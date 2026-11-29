// Firebase da ED's Lanchonete
// Configuração pública do aplicativo Web. Nunca coloque senhas ou chaves de serviço neste arquivo.
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCAVGlMiizcinDbQqSNLI_ezF176FjedEQ",
  authDomain: "ed-s-lanchonete.firebaseapp.com",
  projectId: "ed-s-lanchonete",
  storageBucket: "ed-s-lanchonete.firebasestorage.app",
  messagingSenderId: "434322708162",
  appId: "1:434322708162:web:4b50961301eeba28c5cd5b",
  measurementId: "G-PKY6496K5C"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
