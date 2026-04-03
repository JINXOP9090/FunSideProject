import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDH_ANiqF_3sVDqPsdyn3X_bxG3hjky9X0",
  authDomain: "coop-study.firebaseapp.com",
  projectId: "coop-study",
  storageBucket: "coop-study.firebasestorage.app",
  messagingSenderId: "1039632013205",
  appId: "1:1039632013205:web:8d6d0ddd2e943b89c8889c",
  measurementId: "G-0WYYS0BBTX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);
