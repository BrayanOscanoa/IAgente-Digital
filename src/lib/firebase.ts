import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Evita inicializaciones múltiples en desarrollo o Fast Refresh de Next.js
export const app: FirebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);

// Inicializa Firestore
export const db: Firestore = getFirestore(app);

export interface LeadData {
  name: string;
  company: string;
  service: string;
  source?: string;
  createdAt?: unknown;
}

/**
 * Guarda un lead en la colección 'leads' de Firebase Firestore
 */
export async function saveLeadToFirestore(lead: LeadData): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, 'leads'), {
      ...lead,
      source: lead.source || 'Landing Page - IAgente Digital',
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error('Error guardando lead en Firebase:', error);
    throw error;
  }
}
