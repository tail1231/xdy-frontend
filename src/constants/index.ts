export const STORAGE_KEYS = {
  TOKEN: "token",
  I18N: "i18nextLng",
  THEME: "theme",
} as const;
export type StorageKey = keyof typeof STORAGE_KEYS;
export type StorageValue = (typeof STORAGE_KEYS)[StorageKey]; // "token" | "i18nextLng" | "theme"

export const LANGUAGES = {
  EN_US: "en_US",
  ZH_CN: "zh_CN",
} as const;
export type Language = (typeof LANGUAGES)[keyof typeof LANGUAGES]; // "en_US" | "zh_CN"

export const HTTP_STATUS_CODES = {
  SUCCESS: 200,
  ERROR: 500,
  WARNING: 2000,
  TIMEOUT: 1023,
} as const;

export type HttpStatusCode =
  (typeof HTTP_STATUS_CODES)[keyof typeof HTTP_STATUS_CODES]; // 200 | 500 | 2000 | 1023

export const USER_STATUS = {
  1: "Disabled",
  2: "Enabled",
  3: "Locked",
} as const;
export type UserStatus = 1 | 2 | 3;

export const REQUEST_METHODS = {
  GET: "GET",
  POST: "POST",
  PUT: "PUT",
  DELETE: "DELETE",
} as const;
export type RequestMethod =
  (typeof REQUEST_METHODS)[keyof typeof REQUEST_METHODS]; // "GET" | "POST" | "PUT" | "DELETE"

export const MFA_STATUS = {
  1: "Pending Activation",
  2: "Enabled",
};
export type MfaStatus = 1 | 2;

export const Auth_STATUS = {
  0: "OFF",
  1: "ON",
};
export type AuthStatus = 0 | 1;

export const DISTRICT_LEVEL = {
  province: "2",
  city: "3",
  district: "4",
};

export type DistrictLevel = "province" | "city" | "district";
