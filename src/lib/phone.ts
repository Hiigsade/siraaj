/**
 * Phone Number Normalization and WhatsApp Link Utilities
 * Specially designed for Al-Siraaj Madrasa student and guardian phone handling.
 */

export interface CountryCodeItem {
  code: string;
  name: string;
  label: string;
  flag: string;
  iso: string;
}

export const SUPPORTED_COUNTRY_CODES: CountryCodeItem[] = [
  // Primary (Madrasa Default)
  { code: '+252', name: 'Somalia', label: 'Somalia (+252)', flag: '🇸🇴', iso: 'SO' },

  // All World Countries Alphabetically
  { code: '+93', name: 'Afghanistan', label: 'Afghanistan (+93)', flag: '🇦🇫', iso: 'AF' },
  { code: '+355', name: 'Albania', label: 'Albania (+355)', flag: '🇦🇱', iso: 'AL' },
  { code: '+213', name: 'Algeria', label: 'Algeria (+213)', flag: '🇩🇿', iso: 'DZ' },
  { code: '+376', name: 'Andorra', label: 'Andorra (+376)', flag: '🇦🇩', iso: 'AD' },
  { code: '+244', name: 'Angola', label: 'Angola (+244)', flag: '🇦🇴', iso: 'AO' },
  { code: '+54', name: 'Argentina', label: 'Argentina (+54)', flag: '🇦🇷', iso: 'AR' },
  { code: '+374', name: 'Armenia', label: 'Armenia (+374)', flag: '🇦🇲', iso: 'AM' },
  { code: '+61', name: 'Australia', label: 'Australia (+61)', flag: '🇦🇺', iso: 'AU' },
  { code: '+43', name: 'Austria', label: 'Austria (+43)', flag: '🇦🇹', iso: 'AT' },
  { code: '+994', name: 'Azerbaijan', label: 'Azerbaijan (+994)', flag: '🇦🇿', iso: 'AZ' },
  { code: '+1242', name: 'Bahamas', label: 'Bahamas (+1242)', flag: '🇧🇸', iso: 'BS' },
  { code: '+973', name: 'Bahrain', label: 'Bahrain (+973)', flag: '🇧🇭', iso: 'BH' },
  { code: '+880', name: 'Bangladesh', label: 'Bangladesh (+880)', flag: '🇧🇩', iso: 'BD' },
  { code: '+1246', name: 'Barbados', label: 'Barbados (+1246)', flag: '🇧🇧', iso: 'BB' },
  { code: '+375', name: 'Belarus', label: 'Belarus (+375)', flag: '🇧🇾', iso: 'BY' },
  { code: '+32', name: 'Belgium', label: 'Belgium (+32)', flag: '🇧🇪', iso: 'BE' },
  { code: '+501', name: 'Belize', label: 'Belize (+501)', flag: '🇧🇿', iso: 'BZ' },
  { code: '+229', name: 'Benin', label: 'Benin (+229)', flag: '🇧🇯', iso: 'BJ' },
  { code: '+975', name: 'Bhutan', label: 'Bhutan (+975)', flag: '🇧🇹', iso: 'BT' },
  { code: '+591', name: 'Bolivia', label: 'Bolivia (+591)', flag: '🇧🇴', iso: 'BO' },
  { code: '+387', name: 'Bosnia & Herzegovina', label: 'Bosnia & Herzegovina (+387)', flag: '🇧🇦', iso: 'BA' },
  { code: '+267', name: 'Botswana', label: 'Botswana (+267)', flag: '🇧🇼', iso: 'BW' },
  { code: '+55', name: 'Brazil', label: 'Brazil (+55)', flag: '🇧🇷', iso: 'BR' },
  { code: '+673', name: 'Brunei', label: 'Brunei (+673)', flag: '🇧🇳', iso: 'BN' },
  { code: '+359', name: 'Bulgaria', label: 'Bulgaria (+359)', flag: '🇧🇬', iso: 'BG' },
  { code: '+226', name: 'Burkina Faso', label: 'Burkina Faso (+226)', flag: '🇧🇫', iso: 'BF' },
  { code: '+257', name: 'Burundi', label: 'Burundi (+257)', flag: '🇧🇮', iso: 'BI' },
  { code: '+855', name: 'Cambodia', label: 'Cambodia (+855)', flag: '🇰🇭', iso: 'KH' },
  { code: '+237', name: 'Cameroon', label: 'Cameroon (+237)', flag: '🇨🇲', iso: 'CM' },
  { code: '+1', name: 'Canada', label: 'Canada (+1)', flag: '🇨🇦', iso: 'CA' },
  { code: '+238', name: 'Cape Verde', label: 'Cape Verde (+238)', flag: '🇨🇻', iso: 'CV' },
  { code: '+236', name: 'Central African Republic', label: 'Central African Republic (+236)', flag: '🇨🇫', iso: 'CF' },
  { code: '+235', name: 'Chad', label: 'Chad (+235)', flag: '🇹🇩', iso: 'TD' },
  { code: '+56', name: 'Chile', label: 'Chile (+56)', flag: '🇨🇱', iso: 'CL' },
  { code: '+86', name: 'China', label: 'China (+86)', flag: '🇨🇳', iso: 'CN' },
  { code: '+57', name: 'Colombia', label: 'Colombia (+57)', flag: '🇨🇴', iso: 'CO' },
  { code: '+269', name: 'Comoros', label: 'Comoros (+269)', flag: '🇰🇲', iso: 'KM' },
  { code: '+242', name: 'Congo (Republic)', label: 'Congo (Republic) (+242)', flag: '🇨🇬', iso: 'CG' },
  { code: '+243', name: 'Congo (DRC)', label: 'Congo (DRC) (+243)', flag: '🇨🇩', iso: 'CD' },
  { code: '+506', name: 'Costa Rica', label: 'Costa Rica (+506)', flag: '🇨🇷', iso: 'CR' },
  { code: '+385', name: 'Croatia', label: 'Croatia (+385)', flag: '🇭🇷', iso: 'HR' },
  { code: '+53', name: 'Cuba', label: 'Cuba (+53)', flag: '🇨🇺', iso: 'CU' },
  { code: '+357', name: 'Cyprus', label: 'Cyprus (+357)', flag: '🇨🇾', iso: 'CY' },
  { code: '+420', name: 'Czech Republic', label: 'Czech Republic (+420)', flag: '🇨🇿', iso: 'CZ' },
  { code: '+45', name: 'Denmark', label: 'Denmark (+45)', flag: '🇩🇰', iso: 'DK' },
  { code: '+253', name: 'Djibouti', label: 'Djibouti (+253)', flag: '🇩🇯', iso: 'DJ' },
  { code: '+1767', name: 'Dominica', label: 'Dominica (+1767)', flag: '🇩🇲', iso: 'DM' },
  { code: '+1809', name: 'Dominican Republic', label: 'Dominican Republic (+1809)', flag: '🇩🇴', iso: 'DO' },
  { code: '+593', name: 'Ecuador', label: 'Ecuador (+593)', flag: '🇪🇨', iso: 'EC' },
  { code: '+20', name: 'Egypt', label: 'Egypt (+20)', flag: '🇪🇬', iso: 'EG' },
  { code: '+503', name: 'El Salvador', label: 'El Salvador (+503)', flag: '🇸🇻', iso: 'SV' },
  { code: '+240', name: 'Equatorial Guinea', label: 'Equatorial Guinea (+240)', flag: '🇬🇶', iso: 'GQ' },
  { code: '+291', name: 'Eritrea', label: 'Eritrea (+291)', flag: '🇪🇷', iso: 'ER' },
  { code: '+372', name: 'Estonia', label: 'Estonia (+372)', flag: '🇪🇪', iso: 'EE' },
  { code: '+268', name: 'Eswatini', label: 'Eswatini (+268)', flag: '🇸🇿', iso: 'SZ' },
  { code: '+251', name: 'Ethiopia', label: 'Ethiopia (+251)', flag: '🇪🇹', iso: 'ET' },
  { code: '+679', name: 'Fiji', label: 'Fiji (+679)', flag: '🇫🇯', iso: 'FJ' },
  { code: '+358', name: 'Finland', label: 'Finland (+358)', flag: '🇫🇮', iso: 'FI' },
  { code: '+33', name: 'France', label: 'France (+33)', flag: '🇫🇷', iso: 'FR' },
  { code: '+241', name: 'Gabon', label: 'Gabon (+241)', flag: '🇬🇦', iso: 'GA' },
  { code: '+220', name: 'Gambia', label: 'Gambia (+220)', flag: '🇬🇲', iso: 'GM' },
  { code: '+995', name: 'Georgia', label: 'Georgia (+995)', flag: '🇬🇪', iso: 'GE' },
  { code: '+49', name: 'Germany', label: 'Germany (+49)', flag: '🇩🇪', iso: 'DE' },
  { code: '+233', name: 'Ghana', label: 'Ghana (+233)', flag: '🇬🇭', iso: 'GH' },
  { code: '+30', name: 'Greece', label: 'Greece (+30)', flag: '🇬🇷', iso: 'GR' },
  { code: '+1473', name: 'Grenada', label: 'Grenada (+1473)', flag: '🇬🇩', iso: 'GD' },
  { code: '+502', name: 'Guatemala', label: 'Guatemala (+502)', flag: '🇬🇹', iso: 'GT' },
  { code: '+224', name: 'Guinea', label: 'Guinea (+224)', flag: '🇬🇳', iso: 'GN' },
  { code: '+245', name: 'Guinea-Bissau', label: 'Guinea-Bissau (+245)', flag: '🇬🇼', iso: 'GW' },
  { code: '+592', name: 'Guyana', label: 'Guyana (+592)', flag: '🇬🇾', iso: 'GY' },
  { code: '+509', name: 'Haiti', label: 'Haiti (+509)', flag: '🇭🇹', iso: 'HT' },
  { code: '+504', name: 'Honduras', label: 'Honduras (+504)', flag: '🇭🇳', iso: 'HN' },
  { code: '+852', name: 'Hong Kong', label: 'Hong Kong (+852)', flag: '🇭🇰', iso: 'HK' },
  { code: '+36', name: 'Hungary', label: 'Hungary (+36)', flag: '🇭🇺', iso: 'HU' },
  { code: '+354', name: 'Iceland', label: 'Iceland (+354)', flag: '🇮🇸', iso: 'IS' },
  { code: '+91', name: 'India', label: 'India (+91)', flag: '🇮🇳', iso: 'IN' },
  { code: '+62', name: 'Indonesia', label: 'Indonesia (+62)', flag: '🇮🇩', iso: 'ID' },
  { code: '+98', name: 'Iran', label: 'Iran (+98)', flag: '🇮🇷', iso: 'IR' },
  { code: '+964', name: 'Iraq', label: 'Iraq (+964)', flag: '🇮🇶', iso: 'IQ' },
  { code: '+353', name: 'Ireland', label: 'Ireland (+353)', flag: '🇮🇪', iso: 'IE' },
  { code: '+39', name: 'Italy', label: 'Italy (+39)', flag: '🇮🇹', iso: 'IT' },
  { code: '+225', name: 'Ivory Coast', label: 'Ivory Coast (+225)', flag: '🇨🇮', iso: 'CI' },
  { code: '+1876', name: 'Jamaica', label: 'Jamaica (+1876)', flag: '🇯🇲', iso: 'JM' },
  { code: '+81', name: 'Japan', label: 'Japan (+81)', flag: '🇯🇵', iso: 'JP' },
  { code: '+962', name: 'Jordan', label: 'Jordan (+962)', flag: '🇯🇴', iso: 'JO' },
  { code: '+7', name: 'Kazakhstan', label: 'Kazakhstan (+7)', flag: '🇰🇿', iso: 'KZ' },
  { code: '+254', name: 'Kenya', label: 'Kenya (+254)', flag: '🇰🇪', iso: 'KE' },
  { code: '+383', name: 'Kosovo', label: 'Kosovo (+383)', flag: '🇽🇰', iso: 'XK' },
  { code: '+965', name: 'Kuwait', label: 'Kuwait (+965)', flag: '🇰🇼', iso: 'KW' },
  { code: '+996', name: 'Kyrgyzstan', label: 'Kyrgyzstan (+996)', flag: '🇰🇬', iso: 'KG' },
  { code: '+856', name: 'Laos', label: 'Laos (+856)', flag: '🇱🇦', iso: 'LA' },
  { code: '+371', name: 'Latvia', label: 'Latvia (+371)', flag: '🇱🇻', iso: 'LV' },
  { code: '+961', name: 'Lebanon', label: 'Lebanon (+961)', flag: '🇱🇧', iso: 'LB' },
  { code: '+266', name: 'Lesotho', label: 'Lesotho (+266)', flag: '🇱🇸', iso: 'LS' },
  { code: '+231', name: 'Liberia', label: 'Liberia (+231)', flag: '🇱🇷', iso: 'LR' },
  { code: '+218', name: 'Libya', label: 'Libya (+218)', flag: '🇱🇾', iso: 'LY' },
  { code: '+423', name: 'Liechtenstein', label: 'Liechtenstein (+423)', flag: '🇱🇮', iso: 'LI' },
  { code: '+370', name: 'Lithuania', label: 'Lithuania (+370)', flag: '🇱🇹', iso: 'LT' },
  { code: '+352', name: 'Luxembourg', label: 'Luxembourg (+352)', flag: '🇱🇺', iso: 'LU' },
  { code: '+261', name: 'Madagascar', label: 'Madagascar (+261)', flag: '🇲🇬', iso: 'MG' },
  { code: '+265', name: 'Malawi', label: 'Malawi (+265)', flag: '🇲🇼', iso: 'MW' },
  { code: '+60', name: 'Malaysia', label: 'Malaysia (+60)', flag: '🇲🇾', iso: 'MY' },
  { code: '+960', name: 'Maldives', label: 'Maldives (+960)', flag: '🇲🇻', iso: 'MV' },
  { code: '+223', name: 'Mali', label: 'Mali (+223)', flag: '🇲🇱', iso: 'ML' },
  { code: '+356', name: 'Malta', label: 'Malta (+356)', flag: '🇲🇹', iso: 'MT' },
  { code: '+222', name: 'Mauritania', label: 'Mauritania (+222)', flag: '🇲🇷', iso: 'MR' },
  { code: '+230', name: 'Mauritius', label: 'Mauritius (+230)', flag: '🇲🇺', iso: 'MU' },
  { code: '+52', name: 'Mexico', label: 'Mexico (+52)', flag: '🇲🇽', iso: 'MX' },
  { code: '+373', name: 'Moldova', label: 'Moldova (+373)', flag: '🇲🇩', iso: 'MD' },
  { code: '+377', name: 'Monaco', label: 'Monaco (+377)', flag: '🇲🇨', iso: 'MC' },
  { code: '+976', name: 'Mongolia', label: 'Mongolia (+976)', flag: '🇲🇳', iso: 'MN' },
  { code: '+382', name: 'Montenegro', label: 'Montenegro (+382)', flag: '🇲🇪', iso: 'ME' },
  { code: '+212', name: 'Morocco', label: 'Morocco (+212)', flag: '🇲🇦', iso: 'MA' },
  { code: '+258', name: 'Mozambique', label: 'Mozambique (+258)', flag: '🇲🇿', iso: 'MZ' },
  { code: '+95', name: 'Myanmar', label: 'Myanmar (+95)', flag: '🇲🇲', iso: 'MM' },
  { code: '+264', name: 'Namibia', label: 'Namibia (+264)', flag: '🇳🇦', iso: 'NA' },
  { code: '+977', name: 'Nepal', label: 'Nepal (+977)', flag: '🇳🇵', iso: 'NP' },
  { code: '+31', name: 'Netherlands', label: 'Netherlands (+31)', flag: '🇳🇱', iso: 'NL' },
  { code: '+64', name: 'New Zealand', label: 'New Zealand (+64)', flag: '🇳🇿', iso: 'NZ' },
  { code: '+505', name: 'Nicaragua', label: 'Nicaragua (+505)', flag: '🇳🇮', iso: 'NI' },
  { code: '+227', name: 'Niger', label: 'Niger (+227)', flag: '🇳🇪', iso: 'NE' },
  { code: '+234', name: 'Nigeria', label: 'Nigeria (+234)', flag: '🇳🇬', iso: 'NG' },
  { code: '+389', name: 'North Macedonia', label: 'North Macedonia (+389)', flag: '🇲🇰', iso: 'MK' },
  { code: '+47', name: 'Norway', label: 'Norway (+47)', flag: '🇳🇴', iso: 'NO' },
  { code: '+968', name: 'Oman', label: 'Oman (+968)', flag: '🇴🇲', iso: 'OM' },
  { code: '+92', name: 'Pakistan', label: 'Pakistan (+92)', flag: '🇵🇰', iso: 'PK' },
  { code: '+970', name: 'Palestine', label: 'Palestine (+970)', flag: '🇵🇸', iso: 'PS' },
  { code: '+507', name: 'Panama', label: 'Panama (+507)', flag: '🇵🇦', iso: 'PA' },
  { code: '+675', name: 'Papua New Guinea', label: 'Papua New Guinea (+675)', flag: '🇵🇬', iso: 'PG' },
  { code: '+595', name: 'Paraguay', label: 'Paraguay (+595)', flag: '🇵🇾', iso: 'PY' },
  { code: '+51', name: 'Peru', label: 'Peru (+51)', flag: '🇵🇪', iso: 'PE' },
  { code: '+63', name: 'Philippines', label: 'Philippines (+63)', flag: '🇵🇭', iso: 'PH' },
  { code: '+48', name: 'Poland', label: 'Poland (+48)', flag: '🇵🇱', iso: 'PL' },
  { code: '+351', name: 'Portugal', label: 'Portugal (+351)', flag: '🇵🇹', iso: 'PT' },
  { code: '+974', name: 'Qatar', label: 'Qatar (+974)', flag: '🇶🇦', iso: 'QA' },
  { code: '+40', name: 'Romania', label: 'Romania (+40)', flag: '🇷🇴', iso: 'RO' },
  { code: '+7', name: 'Russia', label: 'Russia (+7)', flag: '🇷🇺', iso: 'RU' },
  { code: '+250', name: 'Rwanda', label: 'Rwanda (+250)', flag: '🇷🇼', iso: 'RW' },
  { code: '+966', name: 'Saudi Arabia', label: 'Saudi Arabia (+966)', flag: '🇸🇦', iso: 'SA' },
  { code: '+221', name: 'Senegal', label: 'Senegal (+221)', flag: '🇸🇳', iso: 'SN' },
  { code: '+381', name: 'Serbia', label: 'Serbia (+381)', flag: '🇷🇸', iso: 'RS' },
  { code: '+248', name: 'Seychelles', label: 'Seychelles (+248)', flag: '🇸🇨', iso: 'SC' },
  { code: '+232', name: 'Sierra Leone', label: 'Sierra Leone (+232)', flag: '🇸🇱', iso: 'SL' },
  { code: '+65', name: 'Singapore', label: 'Singapore (+65)', flag: '🇸🇬', iso: 'SG' },
  { code: '+421', name: 'Slovakia', label: 'Slovakia (+421)', flag: '🇸🇰', iso: 'SK' },
  { code: '+386', name: 'Slovenia', label: 'Slovenia (+386)', flag: '🇸🇮', iso: 'SI' },
  { code: '+27', name: 'South Africa', label: 'South Africa (+27)', flag: '🇿🇦', iso: 'ZA' },
  { code: '+82', name: 'South Korea', label: 'South Korea (+82)', flag: '🇰🇷', iso: 'KR' },
  { code: '+211', name: 'South Sudan', label: 'South Sudan (+211)', flag: '🇸🇸', iso: 'SS' },
  { code: '+34', name: 'Spain', label: 'Spain (+34)', flag: '🇪🇸', iso: 'ES' },
  { code: '+94', name: 'Sri Lanka', label: 'Sri Lanka (+94)', flag: '🇱🇰', iso: 'LK' },
  { code: '+249', name: 'Sudan', label: 'Sudan (+249)', flag: '🇸🇩', iso: 'SD' },
  { code: '+597', name: 'Suriname', label: 'Suriname (+597)', flag: '🇸🇷', iso: 'SR' },
  { code: '+46', name: 'Sweden', label: 'Sweden (+46)', flag: '🇸🇪', iso: 'SE' },
  { code: '+41', name: 'Switzerland', label: 'Switzerland (+41)', flag: '🇨🇭', iso: 'CH' },
  { code: '+963', name: 'Syria', label: 'Syria (+963)', flag: '🇸🇾', iso: 'SY' },
  { code: '+886', name: 'Taiwan', label: 'Taiwan (+886)', flag: '🇹🇼', iso: 'TW' },
  { code: '+992', name: 'Tajikistan', label: 'Tajikistan (+992)', flag: '🇹🇯', iso: 'TJ' },
  { code: '+255', name: 'Tanzania', label: 'Tanzania (+255)', flag: '🇹🇿', iso: 'TZ' },
  { code: '+66', name: 'Thailand', label: 'Thailand (+66)', flag: '🇹🇭', iso: 'TH' },
  { code: '+228', name: 'Togo', label: 'Togo (+228)', flag: '🇹🇬', iso: 'TG' },
  { code: '+1868', name: 'Trinidad & Tobago', label: 'Trinidad & Tobago (+1868)', flag: '🇹🇹', iso: 'TT' },
  { code: '+216', name: 'Tunisia', label: 'Tunisia (+216)', flag: '🇹🇳', iso: 'TN' },
  { code: '+90', name: 'Turkey', label: 'Turkey (+90)', flag: '🇹🇷', iso: 'TR' },
  { code: '+993', name: 'Turkmenistan', label: 'Turkmenistan (+993)', flag: '🇹🇲', iso: 'TM' },
  { code: '+256', name: 'Uganda', label: 'Uganda (+256)', flag: '🇺🇬', iso: 'UG' },
  { code: '+380', name: 'Ukraine', label: 'Ukraine (+380)', flag: '🇺🇦', iso: 'UA' },
  { code: '+971', name: 'United Arab Emirates', label: 'UAE (+971)', flag: '🇦🇪', iso: 'AE' },
  { code: '+44', name: 'United Kingdom', label: 'UK (+44)', flag: '🇬🇧', iso: 'GB' },
  { code: '+1', name: 'United States', label: 'USA (+1)', flag: '🇺🇸', iso: 'US' },
  { code: '+598', name: 'Uruguay', label: 'Uruguay (+598)', flag: '🇺🇾', iso: 'UY' },
  { code: '+998', name: 'Uzbekistan', label: 'Uzbekistan (+998)', flag: '🇺🇿', iso: 'UZ' },
  { code: '+379', name: 'Vatican City', label: 'Vatican City (+379)', flag: '🇻🇦', iso: 'VA' },
  { code: '+58', name: 'Venezuela', label: 'Venezuela (+58)', flag: '🇻🇪', iso: 'VE' },
  { code: '+84', name: 'Vietnam', label: 'Vietnam (+84)', flag: '🇻🇳', iso: 'VN' },
  { code: '+967', name: 'Yemen', label: 'Yemen (+967)', flag: '🇾🇪', iso: 'YE' },
  { code: '+260', name: 'Zambia', label: 'Zambia (+260)', flag: '🇿🇲', iso: 'ZM' },
  { code: '+263', name: 'Zimbabwe', label: 'Zimbabwe (+263)', flag: '🇿🇼', iso: 'ZW' },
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
