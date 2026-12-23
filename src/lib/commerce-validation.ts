export const COMMERCE_LIMITS = {
  minQuantity: 1,
  maxQuantity: 20,
  minNameLength: 2,
  maxNameLength: 100,
  minAddressLength: 8,
  maxAddressLength: 300,
  maxNoteLength: 500
} as const;

export function normalizePhone(value: string): string {
  const digits = value
    .replace(/[০-৯]/g, digit =>
      String("০১২৩৪৫৬৭৮৯".indexOf(digit))
    )
    .replace(/[\s-]/g, "");

  if (digits.startsWith("+880")) {
    return "0" + digits.slice(4);
  }

  if (digits.startsWith("880")) {
    return "0" + digits.slice(3);
  }

  return digits;
}

export function isValidPhone(value: string): boolean {
  return /^01[3-9]\d{8}$/.test(normalizePhone(value));
}

export function isValidQuantity(value: number): boolean {
  return Number.isInteger(value) &&
    value >= COMMERCE_LIMITS.minQuantity &&
    value <= COMMERCE_LIMITS.maxQuantity;
}

export type DeliveryDetails = {
  name: string;
  phone: string;
  district: string;
  upazila: string;
  address: string;
  note?: string;
};

export function validateDelivery(
  details: DeliveryDetails,
  districts: readonly string[]
) {
  const errors: Partial<
    Record<keyof DeliveryDetails, string>
  > = {};

  const name = details.name.trim();
  const address = details.address.trim();

  if (
    name.length < COMMERCE_LIMITS.minNameLength ||
    name.length > COMMERCE_LIMITS.maxNameLength
  ) {
    errors.name = "সঠিক নাম লিখুন।";
  }

  if (!isValidPhone(details.phone)) {
    errors.phone = "সঠিক মোবাইল নম্বর লিখুন।";
  }

  if (!districts.includes(details.district)) {
    errors.district = "জেলা নির্বাচন করুন।";
  }

  if (!details.upazila.trim()) {
    errors.upazila = "উপজেলা বা থানা লিখুন।";
  }

  if (
    address.length < COMMERCE_LIMITS.minAddressLength ||
    address.length > COMMERCE_LIMITS.maxAddressLength
  ) {
    errors.address = "সম্পূর্ণ ঠিকানা লিখুন।";
  }

  if (
    (details.note?.length ?? 0) >
    COMMERCE_LIMITS.maxNoteLength
  ) {
    errors.note = "নোট সর্বোচ্চ ৫০০ অক্ষরের হতে পারবে।";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    normalizedPhone: normalizePhone(details.phone)
  };
}