// Phone numbers typed into the contact form, normalized to E.164 so they work
// as a wa.me target. A bare 9-digit number is taken as Spanish.

/** E.164 (`+34618410378`), or null when it is not a usable phone number. */
export function normalizePhone(value) {
  const raw = String(value ?? '').trim();
  if (!/^[+\d\s().-]+$/.test(raw)) return null;
  const digits = raw.replace(/\D/g, '');
  if (raw.startsWith('+')) return /^[1-9]\d{7,14}$/.test(digits) ? `+${digits}` : null;
  if (digits.startsWith('00')) return /^00[1-9]\d{7,14}$/.test(digits) ? `+${digits.slice(2)}` : null;
  if (/^[6-9]\d{8}$/.test(digits)) return `+34${digits}`;
  return /^34[6-9]\d{8}$/.test(digits) ? `+${digits}` : null;
}
