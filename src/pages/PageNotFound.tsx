import { Button } from '@/components/ui/button';
import { PATH } from '@/route/constantPath';
import { useNavigate } from 'react-router-dom';

export function PageNotFound() {
    const navigate = useNavigate();

    const handleSubmit = async () => {
        navigate(PATH.ORGANIZATIONS);
    };

    return (
        <div className="flex w-full h-full min-h-screen justify-center items-center flex-col">
            <h4 className="text-2xl font-semibold">404 - Not Found</h4>
            <div className="mt-2 mb-4">The page you&apos;re looking for doesn&apos;t exist.</div>
            <Button onClick={handleSubmit}>Go to main page</Button>
        </div>
    );
}

export default PageNotFound;
