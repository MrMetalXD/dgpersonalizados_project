// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import  {getAuth} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


const app = initializeApp({
  apiKey: "AIzaSyDR5_LtGiyfvxaeqPwqxf0Evq_wBEYLzYM",
  authDomain: "dg-personalizados.firebaseapp.com",
  projectId: "dg-personalizados",
  storageBucket: "dg-personalizados.firebasestorage.app",
  appId: "1:621702319132:web:0ab4e4b4c0297b5f7063d9",
});

// Initialize Firebase
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);