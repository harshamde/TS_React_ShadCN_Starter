import { Button } from '@/components/ui/button';
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { OrganizationService } from '@/service/organizationService';
import { setFetchingOrgList, setOrganizationsList } from '@/store/slices/organizationSlice';
// import { useAppDispatch, useAppSelector } from "@/redux/store";
// import {
//   addClientThunk,
//   getClientById,
//   updateClientThunk,
// } from "@/redux/thunks/clientThunk";

import type { CreateOrganizationPayload } from '@/types/organizationTypes';

import { validateEmail, validatePhoneNumber } from '@/utils/dataValidator';
import { Loader2, Plus, User } from 'lucide-react';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { toast } from 'sonner';

// Validation errors interface
interface ValidationErrors {
    [key: string]: string;
}

// Initial form data
const initialFormData: CreateOrganizationPayload = {
    name: '',
    domain: '',
    ownerName: '',
    ownerEmail: '',
    ownerNumber: '',
    ownerPassword: '',
};

const AddOrgDialog = ({ isUpdate = false }: { isUpdate?: boolean }) => {
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const [open, setOpen] = useState(false);
    const [formData, setFormData] = useState<CreateOrganizationPayload>(initialFormData);
    const [errors, setErrors] = useState<ValidationErrors>({});

    //   useEffect(() => {
    //     if (isUpdate && clientData) {
    //       setFormData({
    //         orgName: clientData.name || "",
    //         ownerEmail: clientData.email || "",
    //         clientWhatsAppNumber: clientData.whatsAppNumber || "",
    //         ownerMobileNumber: clientData.mobileNumber || "",
    //         domain: clientData.domain || "",
    //         country: clientData.address?.country || "",
    //         state: clientData.address?.state || "",
    //         city: clientData.address?.city || "",
    //         addressLine1: clientData.address?.addressLine1 || "",
    //         addressLine2: clientData.address?.addressLine2 || "",
    //         pincode: clientData.address?.pincode || "",
    //       });
    //     }
    //   }, [isUpdate, clientData]);

    // Handle input changes
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        // if(name === "ownerMobileNumber" && validatePhoneNumber(value) === false) {
        //   return;
        // }
        setFormData((prev) => ({ ...prev, [name]: value }));

        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    // generic selector
    // const handleSelectChange = (field: string, value: string) => {
    //   setFormData((prev) => ({ ...prev, [field]: value }));
    //   // Clear error for this field
    //   if (errors[field]) {
    //     setErrors((prev) => ({ ...prev, [field]: "" }));
    //   }
    // };

    // Validation functions
    // Comprehensive form validation
    const validateForm = (): boolean => {
        if (typeof formData.name !== 'string' || formData.name.trim() === '') {
            setErrors({ ...errors, name: 'Organization name is required' });
            return false;
        }

        if (typeof formData.ownerName !== 'string' || formData.ownerName.trim() === '') {
            setErrors({ ...errors, ownerName: 'Owner name is required' });
            return false;
        }

        if (typeof formData.ownerEmail !== 'string' || formData.ownerEmail.trim() === '') {
            setErrors({ ...errors, ownerEmail: 'Owner email is required' });
            return false;
        }

        if (typeof formData.ownerNumber !== 'string' || formData.ownerNumber.trim() === '') {
            setErrors({ ...errors, ownerNumber: 'Owner number is required' });
            return false;
        }

        if (typeof formData.ownerPassword !== 'string' || formData.ownerPassword.trim() === '') {
            setErrors({ ...errors, ownerPassword: 'Owner password is required' });
            return false;
        }

        if (formData.name.trim().length < 2) {
            setErrors({
                ...errors,
                name: 'Organization name must be at least 2 characters',
            });
            return false;
        }

        if (!validateEmail(formData.ownerEmail)) {
            setErrors({ ...errors, ownerEmail: 'Please enter a valid email address' });
            return false;
        }

        if (!validatePhoneNumber(formData.ownerNumber)) {
            setErrors({ ...errors, ownerNumber: 'Please enter a valid mobile number' });
            return false;
        }

        if (formData.ownerPassword.trim().length < 4) {
            setErrors({ ...errors, ownerPassword: 'Password is too short' });
            return false;
        }

        if (typeof formData.domain === 'string' && formData.domain.trim() !== '') {
            const domainRegex =
                /^(https?:\/\/)?(www\.)?[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+([\\/\w \\.-]*)*\/?$/;

            if (domainRegex.test(formData.domain) === false) {
                setErrors({ ...errors, domain: 'Domain is not a valid URL' });
                return false;
            }
        }

        return true;
    };

    // Handle form submission
    const handleSubmit = async () => {
        if (!validateForm()) return;

        setLoading(true);

        const orgService = new OrganizationService();

        const { data, status, message } = await orgService.createOrganization(formData);

        setLoading(false);

        if (status === 'SUCCESS' && data) {
            toast.message(message);
            handleClose();
            getOrganizations();
            return;
        }

        toast.error(message);
    };

    // Reset form and close dialog
    const handleClose = () => {
        setFormData(initialFormData);
        setErrors({});
        setOpen(false);
    };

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

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button variant={'outline'}>
                    <div className="flex items-center gap-2">
                        <Plus />
                        <span className="hidden sm:inline ">New Org</span>
                    </div>
                </Button>
            </DialogTrigger>

            <DialogContent
                className="min-w-[10vw] max-h-[95vh] overflow-y-auto"
                showCloseButton={false}
            >
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2 text-xl pb-2 border-b border-gray-200">
                        <User className="w-5 h-5" />
                        {isUpdate ? 'Update Organization' : 'New Organization'}
                    </DialogTitle>
                </DialogHeader>

                {/* {submitStatus === "success" && (
          <Alert className="border-green-200 bg-green-50">
            <CheckCircle className="h-4 w-4 text-green-600" />
            <AlertDescription className="text-green-800">
              Organization added successfully! The dialog will close automatically.
            </AlertDescription>
          </Alert>
        )} */}

                <div className="space-y-8">
                    <div className="space-y-4">
                        {/* <h3 className="text-lg font-semibold text-foreground border-b border-gray-200 pb-2">
              Organization Information
            </h3> */}

                        {/* Main grid container - 1 column on mobile, 3 on tablet, 4 on desktop, 6 on xl */}
                        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                            {/* Organization Name - Full width on all screens */}
                            <div className="md:col-span-2 lg:col-span-2 xl:col-span-3">
                                <Label htmlFor="name" className="text-sm font-medium">
                                    Organization Name
                                </Label>
                                <Input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    placeholder="Enter organization name"
                                    className={`mt-1 ${errors.name ? 'border-red-500' : ''}`}
                                />
                                {errors.name && (
                                    <span className="text-red-500 text-sm mt-1 block">
                                        {errors.name}
                                    </span>
                                )}
                            </div>
                            {/* Domain - Spans 2 cols on xl, 1 on lg, 1 on md */}
                            <div className="md:col-span-2 lg:col-span-2 xl:col-span-3">
                                <Label htmlFor="domain" className="text-sm font-medium">
                                    Domain
                                </Label>
                                <Input
                                    id="domain"
                                    name="domain"
                                    type="text"
                                    value={formData.domain}
                                    onChange={handleInputChange}
                                    placeholder="Enter domain"
                                    className={`mt-1 ${errors.domain ? 'border-red-500' : ''}`}
                                />
                                {errors.domain && (
                                    <span className="text-red-500 text-sm mt-1 block">
                                        {errors.domain}
                                    </span>
                                )}
                            </div>
                            {/* Owner Name - Full width on all screens */}
                            <div className="md:col-span-2 lg:col-span-2 xl:col-span-3">
                                <Label htmlFor="orgName" className="text-sm font-medium">
                                    Owner Name
                                </Label>
                                <Input
                                    id="ownerName"
                                    name="ownerName"
                                    type="text"
                                    value={formData.ownerName}
                                    onChange={handleInputChange}
                                    placeholder="Enter owner name"
                                    className={`mt-1 ${errors.ownerName ? 'border-red-500' : ''}`}
                                />
                                {errors.ownerName && (
                                    <span className="text-red-500 text-sm mt-1 block">
                                        {errors.ownerName}
                                    </span>
                                )}
                            </div>

                            {/* Organization Email - Spans 4 cols on xl, 3 on lg, 2 on md */}
                            <div className="md:col-span-2 lg:col-span-2 xl:col-span-3">
                                <Label htmlFor="ownerEmail" className="text-sm font-medium">
                                    Owner Email
                                </Label>
                                <Input
                                    id="ownerEmail"
                                    name="ownerEmail"
                                    type="email"
                                    value={formData.ownerEmail}
                                    onChange={handleInputChange}
                                    placeholder="Enter email address"
                                    className={`mt-1 ${errors.ownerEmail ? 'border-red-500' : ''}`}
                                />
                                {errors.ownerEmail && (
                                    <span className="text-red-500 text-sm mt-1 block">
                                        {errors.ownerEmail}
                                    </span>
                                )}
                            </div>

                            {/* Mobile Number - Even spacing */}
                            <div className="md:col-span-2 lg:col-span-2 xl:col-span-3">
                                <Label htmlFor="ownerNumber" className="text-sm font-medium">
                                    Mobile Number
                                </Label>

                                <Input
                                    id="ownerNumber"
                                    name="ownerNumber"
                                    type="tel"
                                    value={formData.ownerNumber}
                                    onChange={handleInputChange}
                                    placeholder="Enter mobile number"
                                    className={`mt-1 ${errors.ownerNumber ? 'border-red-500' : ''}`}
                                />
                                {errors.ownerNumber && (
                                    <span className="text-red-500 text-sm mt-1 block">
                                        {errors.ownerNumber}
                                    </span>
                                )}
                            </div>

                            <div className="md:col-span-2 lg:col-span-2 xl:col-span-3">
                                <Label htmlFor="ownerPassword" className="text-sm font-medium">
                                    Password
                                </Label>
                                <Input
                                    id="ownerPassword"
                                    name="ownerPassword"
                                    type="password"
                                    value={formData.ownerPassword}
                                    onChange={handleInputChange}
                                    placeholder="Enter password"
                                    className={`mt-1 ${
                                        errors.ownerPassword ? 'border-red-500' : ''
                                    }`}
                                />
                                {errors.ownerPassword && (
                                    <span className="text-red-500 text-sm mt-1 block">
                                        {errors.ownerPassword}
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-gray-200 justify-end">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={handleClose}
                            disabled={loading}
                            className="flex-1 sm:flex-initial sm:px-8"
                        >
                            Cancel
                        </Button>
                        <Button
                            type="button"
                            disabled={loading}
                            onClick={handleSubmit}
                            className="flex-1 sm:flex-initial sm:px-8 "
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    {isUpdate ? 'Updating Client...' : 'Adding Organization...'}
                                </>
                            ) : isUpdate ? (
                                'Update Client'
                            ) : (
                                'Add Organization'
                            )}
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
};

export default AddOrgDialog;
