import { AppSidebar } from '@/components/ui/AppSidebar';
import { SidebarProvider } from '@/components/ui/sidebar';
import { Outlet } from 'react-router-dom';

function RootLayout() {
    return (
        <SidebarProvider>
            <div className="flex min-h-screen w-full">
                <AppSidebar />

                <div className="flex-1">
                    <Outlet />
                </div>
            </div>
        </SidebarProvider>
    );
}

export default RootLayout;
