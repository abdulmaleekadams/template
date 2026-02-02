import { createBrowserRouter } from 'react-router-dom';
import { ROUTES } from '@/config/routes.config';

// Layouts
import { RootLayout } from '@/layouts/root.layout';
import { AuthLayout } from '@/layouts/auth.layout';
import { DashboardLayout } from '@/layouts/dashboard.layout';

// Pages
import { HomePage } from '@/pages/home.page';
import { LoginPage } from '@/pages/login.page';
import { DashboardPage } from '@/pages/dashboard.page';
import { NotFoundPage } from '@/pages/not-found.page';

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        element: <AuthLayout />,
        children: [
          {
            path: ROUTES.LOGIN,
            element: <LoginPage />,
          },
        ],
      },
      {
        element: <DashboardLayout />,
        children: [
          {
            path: ROUTES.DASHBOARD,
            element: <DashboardPage />,
          },
        ],
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]);
