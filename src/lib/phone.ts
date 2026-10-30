/**
 * Phone Number Normalization and WhatsApp Link Utilities
 * Specially designed for Al-Siraaj Madrasa student and guardian phone handling.
 */

export const SUPPORTED_COUNTRY_CODES = [
  { code: '+252', label: 'Somalia (+252)', flag: '🇸🇴' },
  { code: '+254', label: 'Kenya (+254)', flag: '🇰🇪' },
  { code: '+251', label: 'Ethiopia (+251)', flag: '🇪🇹' },
  { code: '+253', label: 'Djibouti (+253)', flag: '🇩🇯' },
  { code: '+966', label: 'Saudi Arabia (+966)', flag: '🇸🇦' },
  { code: '+971', label: 'UAE (+971)', flag: '🇦🇪' },
  { code: '+44', label: 'UK (+44)', flag: '🇬🇧' },
  { code: '+1', label: 'US / Canada (+1)', flag: '🇺🇸' },
  { code: '+46', label: 'Sweden (+46)', flag: '🇸🇪' },
];

/**
 * Normalizes any phone input into standard international format e.g. +252634123456.
 *
 * Edge cases handled:
 * 1. Explicit "+" or "00" prefix: matches against supported country codes (longest first).
 *    e.g., "+254712345678" while dropdown is "+252" cleanly detects "+254".
 *    Strip any leading zeros right after the country code: "+252 063 4123456" -> "+252634123456".
 * 2. Safe prefix stripping: only strips default country code if remaining subscriber length >= 7.
 *    0634123456 -> +252634123456
 *    634123456 -> +252634123456
 */
export function normalizePhoneNumber(rawInput: string, defaultCountryCode: string = '+252'): string {
  if (!rawInput) return '';

  const trimmed = rawInput.trim();
  let detectedCode = defaultCountryCode.replace(/\D/g, '') || '252';
  let restDigits = '';

  // 1. Explicit "+" or "00" prefix handling
  if (trimmed.startsWith('+') || trimmed.startsWith('00')) {
    const withoutIntlPrefix = trimmed.startsWith('+') ? trimmed.slice(1) : trimmed.slice(2);
    const cleanDigits = withoutIntlPrefix.replace(/\D/g, '');

    // Sort supported country codes by longest clean code first (e.g. 252 before 2, 966 before 9, etc.)
    const sortedCodes = [...SUPPORTED_COUNTRY_CODES]
      .map((c) => c.code.replace(/\D/g, ''))
      .sort((a, b) => b.length - a.length);

    let matched = false;
    for (const code of sortedCodes) {
      if (cleanDigits.startsWith(code) && (cleanDigits.length - code.length) >= 6) {
        detectedCode = code;
        restDigits = cleanDigits.slice(code.length);
        matched = true;
        break;
      }
    }

    if (!matched) {
      restDigits = cleanDigits;
    }
  } else {
    // No explicit "+" or "00" prefix
    const digits = trimmed.replace(/\D/g, '');

    // Only strip cleanDefaultCode if the remaining digits have a valid local subscriber length (>= 7 digits)
    if (digits.startsWith(detectedCode) && (digits.length - detectedCode.length) >= 7) {
      restDigits = digits.slice(detectedCode.length);
    } else {
      restDigits = digits;
    }
  }

  // Strip all leading zeros right after country code (e.g. 063... -> 63..., or +252 063... -> 63...)
  restDigits = restDigits.replace(/^0+/, '');

  if (!restDigits) return '';

  return `+${detectedCode}${restDigits}`;
}

/**
 * Validates whether the phone number is structurally valid.
 */
export function isValidPhone(rawInput: string, defaultCountryCode: string = '+252'): boolean {
  if (!rawInput || !rawInput.trim()) return false;
  const normalized = normalizePhoneNumber(rawInput, defaultCountryCode);
  const digitsOnly = normalized.replace(/\D/g, '');
  return digitsOnly.length >= 10 && digitsOnly.length <= 15;
}

/**
 * Generates a clean direct WhatsApp click-to-chat URL.
 */
export function formatWhatsAppUrl(phone: string, message: string = ''): string {
  const digits = phone.replace(/\D/g, '');
  if (!digits) return 'https://wa.me/';
  if (!message) return `https://wa.me/${digits}`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Official Teacher / Madrasa WhatsApp contact number
 */
export const TEACHER_WHATSAPP = '252638266223';
export const TEACHER_PHONE_DISPLAY = '+252 63 8266223';
export const TEACHER_WHATSAPP_URL = 'https://wa.me/252638266223';
