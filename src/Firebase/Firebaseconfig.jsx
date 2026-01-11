import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  databaseURL:import.meta.env.VITE_FIREBASE_DATABASE_URL,
  projectId:import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:"food-order-app-955f2.appspot.com",
  messagingSenderId:"333519229514",
  appId:"1:333519229514:web:50195935a659648aa20cb3",
  measurementId:"G-RZZ812ZH0C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const Db = getDatabase(app)
export const auth = getAuth(app)
export default app;