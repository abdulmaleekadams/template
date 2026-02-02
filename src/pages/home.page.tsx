import { Link } from 'react-router-dom';
import { Button } from '@/components/ui';
import { ROUTES } from '@/config/routes.config';

export function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">Welcome to Your App</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Enterprise-ready React template with Vite, Tailwind CSS, and Redux Toolkit
        </p>
      </div>

      <div className="flex gap-4">
        <Button asChild>
          <Link to={ROUTES.DASHBOARD}>Go to Dashboard</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to={ROUTES.LOGIN}>Sign In</Link>
        </Button>
      </div>
    </div>
  );
}
