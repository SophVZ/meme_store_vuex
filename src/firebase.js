import { initializeApp } from "firebase/app";
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database'

const firebaseConfig = {
    apiKey: "AIzaSyAkOsxrx92Q02q3bBFufsVyGEh7R3Phs5c",
    authDomain: "memestorevuex.firebaseapp.com",
    projectId: "memestorevuex",
    storageBucket: "memestorevuex.firebasestorage.app",
    messagingSenderId: "402182202015",
    appId: "1:402182202015:web:bd14a163dcdc6fc2a678aa"
};

const app = initializeApp(firebaseConfig);

export const auth=getAuth(app);
export const db=getDatabase(app);