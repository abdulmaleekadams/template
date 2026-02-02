import { Link } from 'react-router-dom';
import { Button } from '@/components/ui';
import { ROUTES } from '@/config/routes.config';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-6xl font-bold">404</h1>
      <p className="text-xl text-muted-foreground">Page not found</p>
      <Button asChild>
        <Link to={ROUTES.HOME}>Go back home</Link>
      </Button>
    </div>
  );
}
