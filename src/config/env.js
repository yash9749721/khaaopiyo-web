/**
 * Centralized environment configuration loaded strictly from Vite env variables.
 * Never hardcode project credentials in application source files.
 */

const rawEnv = import.meta.env;

/**
 * Trim optional string environment values safely.
 * @param {unknown} value
 * @returns {string}
 */
function readEnvString(value) {
  return typeof value === 'string' ? value.trim() : '';
}

export const env = Object.freeze({
  firebase: Object.freeze({
    apiKey: readEnvString(rawEnv.VITE_FIREBASE_API_KEY),
    authDomain: readEnvString(rawEnv.VITE_FIREBASE_AUTH_DOMAIN),
    projectId: readEnvString(rawEnv.VITE_FIREBASE_PROJECT_ID),
    storageBucket: readEnvString(rawEnv.VITE_FIREBASE_STORAGE_BUCKET),
    messagingSenderId: readEnvString(rawEnv.VITE_FIREBASE_MESSAGING_SENDER_ID),
    appId: readEnvString(rawEnv.VITE_FIREBASE_APP_ID),
  }),
  cloudinary: Object.freeze({
    cloudName: readEnvString(rawEnv.VITE_CLOUDINARY_CLOUD_NAME),
    uploadPreset: readEnvString(rawEnv.VITE_CLOUDINARY_UPLOAD_PRESET),
  }),
  whatsappNumber: readEnvString(rawEnv.VITE_WHATSAPP_NUMBER).replace(/[^\d]/g, ''),
});

export const REQUIRED_ENV_KEYS = Object.freeze([
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
  'VITE_FIREBASE_APP_ID',
  'VITE_CLOUDINARY_CLOUD_NAME',
  'VITE_CLOUDINARY_UPLOAD_PRESET',
  'VITE_WHATSAPP_NUMBER',
]);

export const isFirebaseConfigured = Boolean(
  env.firebase.apiKey &&
    env.firebase.authDomain &&
    env.firebase.projectId &&
    env.firebase.appId
);

export const isCloudinaryConfigured = Boolean(
  env.cloudinary.cloudName && env.cloudinary.uploadPreset
);

export const isWhatsAppConfigured = Boolean(env.whatsappNumber);
