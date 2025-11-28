import { logout, type UserType } from '@/store/slices/authSlice';
import { LogOut } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { Button } from './button';
import { Card, CardContent, CardDescription, CardFooter, CardTitle } from './card';
import { Badge } from './badge';

function UserMenu(props: { user: UserType }) {
    const dispatch = useDispatch();
    const { user } = props;

    function handleLogout() {
        dispatch(logout());
    }

    const filterRole = (role: string) => {
        const [first, second] = role.split('_');
        return (
            first.charAt(0) +
            first.substring(1).toLowerCase() +
            ' ' +
            second.charAt(0) +
            second.substring(1).toLowerCase()
        );
    };

    return (
        <Card className="py-2 flex-row rounded-sm items-center justify-between">
            <CardContent className="ps-3 pe-0">
                <CardTitle className="flex gap-1.5 text-sm">
                    {user.name}
                    <Badge variant="secondary" className="text-[.65rem]">
                        {filterRole(user.role)}
                    </Badge>
                </CardTitle>
                <CardDescription className="text-xs mt-1">{user.email}</CardDescription>
            </CardContent>
            <CardFooter className="px-2 pe-2">
                <Button
                    variant={'outline'}
                    className="bg-gray-200 hover:bg-gray-300 cursor-pointer p-0"
                    onClick={handleLogout}
                >
                    <LogOut />
                </Button>
            </CardFooter>
        </Card>
    );
}

export default UserMenu;
