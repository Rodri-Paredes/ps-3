// Configuración de Firebase
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  // Reemplaza con tu configuración de Firebase
  apiKey: "AIzaSyBCB_8Ic_wCFiyh0yGftuU8XyhrWKW6OIU",
  authDomain: "ps-3-81187.firebaseapp.com",
  projectId: "ps-3-81187",
  storageBucket: "ps-3-81187.firebasestorage.app",
  messagingSenderId: "459293501537",
  appId: "1:459293501537:web:0a5e1e14433baef00a6220"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Inicializar Firebase Authentication y obtener una referencia al servicio
export const auth = getAuth(app);
export default app;