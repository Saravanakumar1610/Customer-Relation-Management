export interface Customer {
    id?: number;

  // BASIC
  customerType: 'Individual' | 'Business';
  firstName: string;
  lastName: string;
  displayName: string;
  gender?: 'Male' | 'Female' | 'Other';
  dateOfBirth?: string;
  profileImage?: string;

  // CONTACT
  email: string;
  alternateEmail?: string;
  mobile: string;
  alternateMobile?: string;
  whatsappNumber?: string;
  phoneCountryCode?: string;

  // ADDRESS
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  country?: string;
  pincode?: string;
  latitude?: number;
  longitude?: number;

  // BUSINESS
  companyName?: string;   // ✅ REQUIRED FOR LIST UI
  gstNumber?: string;
  panNumber?: string;
  industry?: string;
  companySize?: string;
  website?: string;

  // STATUS
  status: 'Active' | 'Lead' | 'Inactive';
}
