export type CreateOrganizationPayload = {
  name: string;
  domain: string;
  ownerPassword: string;
  ownerEmail: string;
  ownerNumber: string;
  ownerName: string;
};

export type CreateOrgForm = {
  name: string;
  domain: string;
  ownerName: string;
  ownerEmail: string;
  ownerNumber: string;
  role: string;
};
