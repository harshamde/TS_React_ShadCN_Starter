import { API_PATH } from "@/route/constantPath";
import type { CreateOrganizationPayload } from "@/types/organizationTypes";
import axiosInstance from "@/utils/axios";
import { AxiosError } from "axios";

export interface IOrganizationData {
    id: string;
    name: string;
    domain: string;
    createdBy: string;
    status: string;
    createdAt: string;
    updatedAt: string;
    users: [
        {
            id: string;
            name: string;
            number: string;
            email: string;
            role: string;
            createdAt: string;
            updatedAt: string;
        }
    ]
}
export class OrganizationService {
    public async getOrganizations(): Promise<{ status: 'SUCCESS' | 'FAILED', message: string, data: Array<IOrganizationData> | null }> {
        try {
            const { data } = await axiosInstance.get(API_PATH.ORGANIZATION.GET_ALL);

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

    public async createOrganization(payload: CreateOrganizationPayload): Promise<{ status: 'SUCCESS' | 'FAILED', message: string, data: Array<IOrganizationData> | null }> {
        try {
            const { data } = await axiosInstance.post(API_PATH.ORGANIZATION.CREATE, payload);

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