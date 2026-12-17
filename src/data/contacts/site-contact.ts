// Set NEXT_PUBLIC_CONTACT_PHONE to display the shop's phone number.
const configuredPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim();
const phoneDigits = configuredPhone?.replace(/\D/g, "");

export const contactPhone = phoneDigits && phoneDigits.length >= 7 && phoneDigits.length <= 15
  ? configuredPhone
  : undefined;
export const contactPhoneHref = contactPhone ? `tel:+${phoneDigits}` : undefined;
