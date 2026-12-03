export const UPI_TRANSACTION_ID_REGEX = /^\d{12}$/;
export const NEFT_RTGS_TRANSACTION_ID_REGEX = /^[a-zA-Z0-9]{16,22}$/;
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function digitsOnly(value: string) {
  return value.replace(/\D/g, '');
}

export function isValidPhone(value: string) {
  return digitsOnly(value).length === 10;
}

export function isValidAadhar(value: string) {
  return /^\d{12}$/.test(digitsOnly(value));
}

export function isValidEmail(value: string) {
  return EMAIL_REGEX.test(value.trim());
}

export function validateUpiTransactionId(value: string) {
  return UPI_TRANSACTION_ID_REGEX.test(value.trim());
}

export function validateMonetaryTransactionId(value: string, paymentMethod: string) {
  const normalized = value.trim();
  const method = paymentMethod.toUpperCase();

  if (method.includes('NEFT') || method.includes('RTGS')) {
    return NEFT_RTGS_TRANSACTION_ID_REGEX.test(normalized);
  }

  return validateUpiTransactionId(normalized);
}

export function parsePositiveInteger(value: string) {
  const parsed = Number.parseInt(value.trim(), 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
}
