export interface CheckoutInfo {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export const validCheckoutInfo: CheckoutInfo = {
  firstName: 'Asha',
  lastName: 'Tester',
  postalCode: '44600',
};

export interface MissingFieldCase {
  title: string;
  info: Partial<CheckoutInfo>;
  expectedError: string;
}

export const missingFieldCases: MissingFieldCase[] = [
  { title: 'all fields empty', info: {}, expectedError: 'First Name is required' },
  { title: 'last name and postal code empty', info: { firstName: 'Asha' }, expectedError: 'Last Name is required' },
  { title: 'postal code empty', info: { firstName: 'Asha', lastName: 'Tester' }, expectedError: 'Postal Code is required' },
];
