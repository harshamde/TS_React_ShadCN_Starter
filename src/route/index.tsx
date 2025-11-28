import OrganizationsPage from '@/components/organization/OrganizationsPage';
import RootLayout from '@/layout/RootLayout';
import AuthGuard from '@/lib/AuthGuard';
import { LoginForm } from '@/pages/LoginForm';
import PageNotFound from '@/pages/PageNotFound';
import { createBrowserRouter } from 'react-router-dom';
import { PATH } from './constantPath';

export const routes = createBrowserRouter([
    {
        path: PATH.ROOT,
        element: (
            <AuthGuard>
                <RootLayout />
            </AuthGuard>
        ),
        errorElement: <PageNotFound />,
        children: [
            {
                path: PATH.ORGANIZATIONS,
                element: <OrganizationsPage />,
            },
        ],
    },
    {
        path: PATH.LOGIN,
        element: <LoginForm />,
    },
]);

export default routes;
