// Bikram Sambat (BS) month lengths, 12 months per year (Baisakh .. Chaitra).
// Source: community BS calendar dataset (github.com/milantarami/nepali-calendar, BS.php), cross-checked
// for 2080-2083 against published tables, and for 2083 against the Ministry of Home Affairs 2083 holiday
// notice (every month start date in 2083 matches).
//
// HOW TO EXTEND: add the next year's row below and raise MAX_YEAR once the year's month lengths are
// confirmed from a published calendar. Do not add rows from unverified sources.
export const BS_MONTH_DAYS = {
  2070: [31, 31, 31, 32, 31, 31, 29, 30, 30, 29, 30, 30],
  2071: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2072: [31, 32, 31, 32, 31, 30, 30, 29, 30, 29, 30, 30],
  2073: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 31],
  2074: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2075: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2076: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2077: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2078: [31, 31, 31, 32, 31, 31, 30, 29, 30, 29, 30, 30],
  2079: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2080: [31, 32, 31, 32, 31, 30, 30, 30, 29, 29, 30, 30],
  2081: [31, 32, 31, 32, 31, 30, 30, 30, 29, 30, 29, 31],
  2082: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2083: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
  2084: [31, 31, 32, 31, 31, 31, 30, 29, 30, 29, 30, 30],
};

export const MIN_YEAR = 2070;
export const MAX_YEAR = 2084;

// Anchor: 1 Baisakh 2084 BS = 14 April 2027 AD (Nepali New Year 2084).
export const ANCHOR = { bs: [2084, 1, 1], ad: [2027, 4, 14] };
