// Importa as funções principais do Firebase
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Configuração do seu projeto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDtmGbKYwIsTQM4Gg8qen3P42FMbcCzvI4",
  authDomain: "lyricsapp-c5d87.firebaseapp.com",
  projectId: "lyricsapp-c5d87",
  storageBucket: "lyricsapp-c5d87.firebasestorage.app",
  messagingSenderId: "408959093165",
  appId: "1:408959093165:web:c8c3c202b688b35261b924",
  measurementId: "G-1RTEPKTH5D"
};

// Inicializa o app Firebase
const app = initializeApp(firebaseConfig);

// Inicializa o Firestore
export const db = getFirestore(app);
