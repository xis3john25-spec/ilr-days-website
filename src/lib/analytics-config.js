// Where the website reports to. All of these are public values.
export const API_URL = (import.meta.env.PUBLIC_API_URL
  || (import.meta.env.DEV ? 'http://localhost:4000' : 'https://ilr-days-backend.vercel.app')).replace(/\/+$/, '');

// Visits from any other address (your computer, previews) are marked as tests.
export const LIVE_HOSTS = [new URL(import.meta.env.SITE || 'https://ilr-days.vercel.app').hostname];

// Firebase web app of the "ilr-days" project, used for Google Analytics.
export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyByk-minpJSFeChfQwMwpZGRZvAM0E34jg',
  authDomain: 'ilr-days.firebaseapp.com',
  projectId: 'ilr-days',
  storageBucket: 'ilr-days.firebasestorage.app',
  messagingSenderId: '829179579763',
  appId: '1:829179579763:web:7b67fd11e303b18bc18906',
  measurementId: 'G-9B8Z1WDXQ0',
};
