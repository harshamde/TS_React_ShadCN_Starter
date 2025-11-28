import HeaderComponent from '../ui/custom-header';
import AddOrgDialog from './AddOrgDialog';
import OrganizationsContent from './OrganizationsContent';

export default function OrganizationsPage() {
    return (
        <div className="flex min-h-screen w-full flex-col">
            <HeaderComponent title="Organizations" actions={[<AddOrgDialog />]} />
            <div className="p-4">
                <OrganizationsContent />
            </div>
        </div>
    );
}
