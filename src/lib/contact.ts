import { companyData } from "@/data/companyData";

const { contactInfo } = companyData.contactPage;
const { socialLinks } = companyData.brand;

/** True when at least one real contact detail or social channel is filled in companyData. */
export const hasContactDetails = Boolean(
  contactInfo.email ||
    contactInfo.phone ||
    contactInfo.addressLines.length > 0 ||
    contactInfo.businessHours.length > 0 ||
    socialLinks.length > 0,
);
