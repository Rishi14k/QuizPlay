import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBli23bpf2o8YADv2QZvSz9Iy9FwFEhSqQ",
  authDomain: "quiz-player-43b27.firebaseapp.com",
  projectId: "quiz-player-43b27",
  storageBucket: "quiz-player-43b27.firebasestorage.app",
  messagingSenderId: "14944351451",
  appId: "1:14944351451:web:b15bcbfaabf5ea322548fe",
  measurementId: "G-FQPPEQH37V"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);