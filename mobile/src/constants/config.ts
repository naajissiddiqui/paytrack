import { Platform } from 'react-native';
import { API_BASE_URL as ENV_API_BASE_URL } from '@env';

const DEFAULT_EMULATOR_API_URL =
  Platform.OS === 'android'
    ? 'http://10.0.2.2:5000'
    : 'http://localhost:5000';

/**
 * Resolves API base URL from mobile/.env (API_BASE_URL).
 * Falls back to emulator/simulator defaults when .env is missing or empty.
 */
export const API_BASE_URL =
  (ENV_API_BASE_URL ?? '').trim().replace(/\/+$/, '') || DEFAULT_EMULATOR_API_URL;

export const REQUEST_TIMEOUT_MS = 10000;

export const APP_NAME = 'PayTrack';
export const MAX_RECIPIENT_LENGTH = 100;
export const MAX_DESCRIPTION_LENGTH = 200;
export const MAX_AMOUNT = 10_000_000;
