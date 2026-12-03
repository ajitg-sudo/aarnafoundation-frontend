export type FormErrors = Record<string, string>;

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  id?: number;
  emailSent?: boolean;
  errors?: FormErrors;
  data?: T;
}

export interface ApplicationPayload {
  formType: 'Internship' | 'Volunteer';
  name: string;
  contactNumber: string;
  dateOfBirth: string;
  gender: string;
  residentialAddress: string;
  collegeName: string;
  collegeAddress: string;
  presentEducation: string;
  startDate: string;
  endDate: string;
  aadharNumber: string;
  preferredActivity: string;
  TransactionID: string;
}

export interface InKindItem {
  itemName: string;
  quantity: string;
  description: string;
}

export interface DonationPayload {
  type: 'monetary' | 'in-kind';
  firstName?: string;
  lastName?: string;
  email?: string;
  phone: string;
  address?: string;
  amount?: number;
  fund?: string;
  paymentMethod?: string;
  transactionId?: string;
  items?: InKindItem[];
}
