import { Home } from 'lucide-react';

import {
   Sidebar,
   SidebarContent,
   SidebarFooter,
   SidebarGroup,
   SidebarGroupContent,
   SidebarHeader,
   SidebarMenu,
   SidebarMenuButton,
   SidebarMenuItem,
} from '@/components/ui/sidebar';
import { PATH } from '@/route/constantPath';
import { useNavigate } from 'react-router-dom';
import { Separator } from './separator';
import UserMenu from './UserMenu';
import { useSelector } from 'react-redux';
import type { RootState } from '@/store/store';
import type { UserType } from '@/store/slices/authSlice';

// Menu items.
const items = [
   {
      title: 'Organizations',
      url: PATH.ORGANIZATIONS,
      icon: Home,
   },
   // {
   //   title: "Settings",
   //   url: "#",
   //   icon: Settings,
   // },
];

export function AppSidebar() {
   const navigate = useNavigate();
   const user = useSelector((state: RootState) => state.auth.user) as UserType;

   function handleClick() {
      navigate(PATH.ORGANIZATIONS);
   }

   return (
      <Sidebar>
         <SidebarHeader className="h-16 flex-row items-center ">
            <button onClick={handleClick} className="font-bold text-xl">
               {user.organization}
            </button>
         </SidebarHeader>
         <Separator />
         <SidebarContent className="">
            <SidebarGroup>
               <SidebarGroupContent className="">
                  <SidebarMenu>
                     {items.map((item) => (
                        <SidebarMenuItem key={item.title}>
                           <SidebarMenuButton asChild className="h-10 border rounded-sm">
                              <a href={item.url} className="h-full">
                                 <item.icon className="" />
                                 <span>{item.title}</span>
                              </a>
                           </SidebarMenuButton>
                        </SidebarMenuItem>
                     ))}
                  </SidebarMenu>
               </SidebarGroupContent>
            </SidebarGroup>
         </SidebarContent>
         <SidebarFooter className="pb-5">
            <UserMenu user={user}/>
         </SidebarFooter>
      </Sidebar>
   );
}
