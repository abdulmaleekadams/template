import { Bell, Search, User } from 'lucide-react';
import { Button } from '@/components/ui';
import { useAppSelector } from '@/store/store';

export function Header() {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <header className="flex h-16 items-center justify-between border-b bg-card px-6">
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search..."
            className="h-9 w-64 rounded-md border border-input bg-background pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon">
          <Bell className="h-5 w-5" />
        </Button>

        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <User className="h-5 w-5" />
          </div>
          {user && (
            <div className="hidden md:block">
              <p className="text-sm font-medium">{user.userFirstName} {user.userLastName}</p>
              <p className="text-xs text-muted-foreground">{user.userEmail}</p>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
