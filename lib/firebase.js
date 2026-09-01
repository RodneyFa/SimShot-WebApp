import { initializeApp, getApps } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey:            'AIzaSyAfDGROooi0ZWOM7s4RLz2J6ivmPUfYov0',
  authDomain:        'simshot-bookings.firebaseapp.com',
  projectId:         'simshot-bookings',
  storageBucket:     'simshot-bookings.firebasestorage.app',
  messagingSenderId: '818866538013',
  appId:             '1:818866538013:web:e36705601092a3010628f4',
}

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0]
export const db = getFirestore(app)
export const auth = getAuth(app)
