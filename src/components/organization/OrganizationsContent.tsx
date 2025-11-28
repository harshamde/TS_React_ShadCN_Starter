import { OrganizationService, type IOrganizationData } from '@/service/organizationService';
import { setFetchingOrgList, setOrganizationsList } from '@/store/slices/organizationSlice';
import type { RootState } from '@/store/store';
import moment from 'moment';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'sonner';
import { Card, CardContent, CardFooter, CardHeader } from '../ui/card';
import { Spinner } from '../ui/spinner';

const getAvatar = (name: string) => {
    return (
        name && (
            <span className="bg-gray-900 text-gray-50 p-1 px-3 rounded-full">
                {name.charAt(0).toUpperCase()}
            </span>
        )
    );
};

function OrgCard(props: { orgData: IOrganizationData }) {
    const { users, createdAt, name } = props.orgData;

    const getFormattedData = (date: string) => {
        return moment(date).format('Do MMMM YYYY');
    };

    return (
        <Card className="w-full py-4">
            <CardHeader className="font-bold flex items-center gap-2 px-4">
                {getAvatar(name)} {name}
            </CardHeader>
            <CardContent className="text-sm font-medium px-4 flex flex-col gap-1">
                <div>
                    Owner name: <span className="font-normal">{users[0].name}</span>
                </div>
                <div>
                    Owner email: <span className="font-normal">{users[0].email}</span>
                </div>
            </CardContent>
            <CardFooter className="self-end italic text-[.75rem] text-[#787878] px-4 mt-3">
                Created On:{' '}
                <span className="font-medium">&nbsp; {getFormattedData(createdAt)}</span>
            </CardFooter>
        </Card>
    );
}

const OrganizationsContent = () => {
    const dispatch = useDispatch();
    const { organizations: orgList, loading } = useSelector(
        (store: RootState) => store.organization
    );

    const getOrganizations = async () => {
        dispatch(setFetchingOrgList());

        const orgService = new OrganizationService();

        const { data, status, message } = await orgService.getOrganizations();

        if (status === 'SUCCESS' && data) {
            dispatch(setOrganizationsList(data));
            return;
        }

        toast.error(message);
    };

    useEffect(() => {
        getOrganizations();
    }, []);

    if (loading) {
        return (
            <div
                className="flex w-full h-full items-center justify-center flex-col gap-2"
                style={{ marginTop: '-2rem' }}
            >
                <Spinner className="size-6" />
                <p className="text-lg font-medium">Fetching organizations...</p>
            </div>
        );
    }

    if (orgList.length === 0) {
        return (
            <div
                className="flex w-full h-full items-center justify-center flex-col gap-2"
                style={{ marginTop: '-2rem' }}
            >
                <p className="text-lg font-medium">Not found!</p>
                <p className="text-md font-small text-[#989898]">Please add an organization</p>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-4 gap-4">
            {orgList.map((orgData: IOrganizationData, index: number) => {
                return <OrgCard key={index} orgData={orgData} />;
            })}
        </div>
    );
};
export default OrganizationsContent;
