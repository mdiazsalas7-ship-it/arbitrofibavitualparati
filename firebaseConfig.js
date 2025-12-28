// Importamos las herramientas necesarias
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth'; // <--- Agregamos esto para el Login
import { getFirestore } from 'firebase/firestore'; // <--- Agregamos esto para la Base de Datos

// Tu configuración (Ya tiene tus datos correctos)
const firebaseConfig = {
  apiKey: 'AIzaSyAZecV2aqggBPU0Cz3uMddPBgYjYEIPxBk',
  authDomain: 'arbitro-elite-pro.firebaseapp.com',
  projectId: 'arbitro-elite-pro',
  storageBucket: 'arbitro-elite-pro.firebasestorage.app',
  messagingSenderId: '68607121848',
  appId: '1:68607121848:web:ddf9877819c067c139974d',
  measurementId: 'G-K41JZF3RCP',
};

// Inicializamos Firebase
const app = initializeApp(firebaseConfig);

// Inicializamos y exportamos los servicios para usarlos en la App
export const auth = getAuth(app); // <--- Exportamos el servicio de autenticación
export const db = getFirestore(app); // <--- Exportamos la base de datos
