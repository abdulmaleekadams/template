import { Link, useLocation } from 'react-router-dom';
import { Home, Settings, Users, LayoutDashboard } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ROUTES } from '@/config/routes.config';
import { useAppSelector, useAppDispatch } from '@/store/store';
import { toggleSidebar } from '@/store/slices/ui.slice';

const navItems = [
  { label: 'Dashboard', href: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { label: 'Users', href: ROUTES.ADMIN_USERS, icon: Users },
  { label: 'Settings', href: ROUTES.SETTINGS, icon: Settings },
];

export function Sidebar() {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const sidebarOpen = useAppSelector((state) => state.ui.sidebarOpen);

  return (
    <aside
      className={cn(
        'flex h-full flex-col border-r bg-card transition-all duration-300',
        sidebarOpen ? 'w-64' : 'w-16'
      )}
    >
      <div className="flex h-16 items-center justify-between border-b px-4">
        {sidebarOpen && <span className="text-lg font-semibold">App Name</span>}
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="rounded-md p-2 hover:bg-accent"
        >
          <Home className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 p-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {sidebarOpen && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
