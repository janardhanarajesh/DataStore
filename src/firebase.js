import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";
import { getFirestore } from "firebase/firestore";
const firebaseConfig = {
  apiKey: "AIzaSyDjLG1_TSebavXLljDOHvSH7xFLdTDNndU",
  authDomain: "clouds-c174b.firebaseapp.com",
  projectId: "clouds-c174b",
  storageBucket: "clouds-c174b.firebasestorage.app",
  messagingSenderId: "874071672697",
  appId: "1:874071672697:web:dde6b20a15407366ffd1a8",
  measurementId: "G-P502D3CQWV"
};
const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);
export const db = getFirestore(app);