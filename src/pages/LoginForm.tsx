import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import PasswordInput from '@/components/ui/PasswordInput';
import { cn } from '@/lib/utils';
import { PATH } from '@/route/constantPath';
import { AuthService } from '@/service/authService';
import { login } from '@/store/slices/authSlice';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

export function LoginForm({ className, ...props }: React.ComponentProps<'div'>) {
   const navigate = useNavigate();
   const [email, setEmail] = useState<string>('');
   const [password, setPassword] = useState<string>('');

   const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      const authService = new AuthService();
      const { status, message, data } = await authService.login(email, password);

      if (status === 'SUCCESS' && data) {
         // window.sessionStorage.setItem("token", data.token.trim());
         login({
            name: data.name,
            email: data.email,
            organization: data.organization,
            role: data.role,
         });
         navigate(PATH.ORGANIZATIONS);
         return;
      }

      toast.error(message);
   };

   return (
      <div className="flex justify-center items-center" style={{ height: '95vh' }}>
         <div className="w-80">
            <div className={cn('flex flex-col gap-6', className)} {...props}>
               <Card>
                  <CardHeader className="justify-center">
                     <CardTitle className="text-xl font-semibold">Login</CardTitle>
                  </CardHeader>
                  <CardContent>
                     <form onSubmit={handleSubmit}>
                        <FieldGroup>
                           <Field>
                              <FieldLabel htmlFor="email">Email</FieldLabel>
                              <Input
                                 value={email}
                                 onChange={(e) => setEmail(e.target.value)}
                                 id="email"
                                 type="email"
                                 placeholder="example@gmail.com"
                                 required
                              />
                           </Field>
                           <Field>
                              <div className="flex items-center">
                                 <FieldLabel htmlFor="password">Password</FieldLabel>
                              </div>
                              <PasswordInput
                                 value={password}
                                 handleOnChange={(e) => setPassword(e.target.value)}
                              />
                           </Field>
                           <Field>
                              <Button type="submit">Login</Button>
                           </Field>
                        </FieldGroup>
                     </form>
                  </CardContent>
               </Card>
            </div>
         </div>
      </div>
   );
}

export default LoginForm;
