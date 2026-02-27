// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAdsS0VX8BAGBjeJUn3FrBSjuFoNDDM5h0",
  authDomain: "agentic-ai-499ab.firebaseapp.com",
  projectId: "agentic-ai-499ab",
  storageBucket: "agentic-ai-499ab.firebasestorage.app",
  messagingSenderId: "699883142565",
  appId: "1:699883142565:web:8b3908eb9b1f9b01df7c4c",
  databaseURL: "https://agentic-ai-499ab-default-rtdb.firebaseio.com/"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and export
export const auth = getAuth(app);

// Initialize Firebase Realtime Database and export
export const database = getDatabase(app);

export default app;
