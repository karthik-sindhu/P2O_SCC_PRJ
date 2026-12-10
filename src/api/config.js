export const USE_MOCK = false;

const metaEnv = typeof import.meta !== 'undefined' && import.meta.env ? import.meta.env : {};

export const API_BASE_URL = metaEnv.VITE_API_BASE_URL || '/api';
export const SOURCING_API_BASE_URL = metaEnv.VITE_SOURCING_API_BASE_URL || '/api/v1/data';
export const WORKON_EMAIL_API_URL = metaEnv.VITE_WORKON_EMAIL_API_URL || '/api/workon/send-email';

export const IS_STANDALONE = metaEnv.MODE === 'standalone';

// Standalone (file://) builds use hash routing, so plain anchors need a '#' prefix.
export const HREF_PREFIX = IS_STANDALONE ? '#' : '';
