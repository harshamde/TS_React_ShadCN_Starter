import { API_PATH } from "@/route/constantPath";
import axiosInstance from "@/utils/axios";
import { AxiosError } from "axios";

export class UserService {

    public async verifyUser(): Promise<{status: 'SUCCESS' | 'FAILED', message: string, data: { name:string; email:string; organization: string; role: string } | null}> {
        try {
           const { data } = await axiosInstance.get(API_PATH.VERIFY_USER);
                       
           return { status: 'SUCCESS', message: data.message, data: data.data };
        } catch (_error) {
            const error = _error as Error;

            let message = error.message ?? "Something went wrong";

            if (error instanceof AxiosError && error.response && error.response.data && error.response.data.message) {
                message = error.response.data.message
            }

            return { status: 'FAILED', message, data: null };
        }
    };

}