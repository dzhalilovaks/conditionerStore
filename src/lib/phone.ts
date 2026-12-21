export function normalizePhone(value: string): string | null {
  const digits = value.replace(/\D/g, "");
  const national = digits.length === 11 && (digits[0] === "7" || digits[0] === "8")
    ? digits.slice(1)
    : digits;
  return /^\d{10}$/.test(national) ? `+7${national}` : null;
}

export function formatPhoneInput(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.length > 10 && (digits[0] === "7" || digits[0] === "8")) digits = digits.slice(1);
  digits = digits.slice(0, 10);
  const area = digits.slice(0, 3);
  const first = digits.slice(3, 6);
  const second = digits.slice(6, 8);
  const last = digits.slice(8, 10);
  return [area && `(${area}`, area.length === 3 && ")", first && ` ${first}`, second && `-${second}`, last && `-${last}`].filter(Boolean).join("");
}
