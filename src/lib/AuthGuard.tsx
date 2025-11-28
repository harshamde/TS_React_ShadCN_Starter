import { PATH } from '@/route/constantPath';
import { UserService } from '@/service/userService';
import { setAuthData, type UserType } from '@/store/slices/authSlice';
import type { AppDispatch, RootState } from '@/store/store';
import { Loader } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

const AuthGuard = ({ children }: { children: React.ReactNode }) => {
   const dispatch = useDispatch<AppDispatch>();
   const isUserAuthenticated = useSelector((state: RootState) => state.auth.isAuthenticated);
   const [verificationComplete, setVerificationComplete] = useState(false);

   const verify = async () => {
      const userService = new UserService();

      const { data, status } = await userService.verifyUser();

      if (status === 'SUCCESS') {
         dispatch(setAuthData(data as UserType));
      }

      setVerificationComplete(true);
   };

   useEffect(() => {
      verify();
   }, [dispatch]);

   if (!verificationComplete) {
      return (
         <div className="flex flex-col items-center justify-center h-screen w-screen text-gray-700">
            <Loader className="animate-spin w-10 h-10 mb-4 text-gray-900" />
            <p className="text-lg font-medium">Loading...</p>
         </div>
      );
   }

   if (!isUserAuthenticated) {
      return <Navigate to={`/${PATH.LOGIN}`} replace />;
   }

   return <>{children}</>;
};

export default AuthGuard;
