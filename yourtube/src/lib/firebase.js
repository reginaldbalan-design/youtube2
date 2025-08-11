// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth,GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBoKBluKIuIu7K2qu5n6IopTiUvhACMOcc",
  authDomain: "yourtube-727ff.firebaseapp.com",
  projectId: "yourtube-727ff",
  storageBucket: "yourtube-727ff.firebasestorage.app",
  messagingSenderId: "973477032055",
  appId: "1:973477032055:web:1d26454a99c90cda579672"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
export { auth, provider };