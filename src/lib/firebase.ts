import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { initializeAuth } from 'firebase/auth';
import { persistence } from './authPersistence';

const firebaseConfig = {
  apiKey: 'AIzaSyApeXHjJGppGcpcDdRNVM6HaX1E9aIWylc',
  authDomain: 'iwamad-chat-a894b.firebaseapp.com',
  databaseURL: 'https://iwamad-chat-a894b-default-rtdb.europe-west1.firebasedatabase.app',
  projectId: 'iwamad-chat-a894b',
  storageBucket: 'iwamad-chat-a894b.firebasestorage.app',
  messagingSenderId: '601667129403',
  appId: '1:601667129403:web:13c139de881751aee0cc1e',
};

export const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = initializeAuth(app, { persistence });
