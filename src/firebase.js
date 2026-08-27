import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDmzZGFMhDqHZxDFZijZkRlJt9NwLmNqVc",
  authDomain: "safeyatra-1a508.firebaseapp.com",
  projectId: "safeyatra-1a508",
  storageBucket: "safeyatra-1a508.firebasestorage.app",
  messagingSenderId: "70932364877",
  appId: "1:70932364877:web:9a0d840c0b20b01ef56604"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const provider = new GoogleAuthProvider();