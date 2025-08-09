import { initializeApp } from "firebase/app";
import { initializeFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Tu configuración de Firebase, proporcionada anteriormente.
const firebaseConfig = {
  apiKey: "AIzaSyBC9SWCW3ynNzdGeZSddLdYWf9uzgvDRjs",
  authDomain: "pasteleria-ruby.firebaseapp.com",
  projectId: "pasteleria-ruby",
  storageBucket: "pasteleria-ruby.firebasestorage.app",
  messagingSenderId: "469646147035",
  appId: "1:469646147035:web:924297a9f3cce2e0eb7bfe",
  measurementId: "G-3EMJTP87BF"
};

// Inicializar la aplicación de Firebase
const app = initializeApp(firebaseConfig);

// Obtener instancias de los servicios y exportarlas para su uso en otros archivos.
// Se usa initializeFirestore con long-polling para mejorar la conectividad en redes restrictivas.
// Se ha eliminado la caché persistente para diagnosticar y resolver el problema de conexión.
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});
export const auth = getAuth(app);