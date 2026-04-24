import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCv8Dlzn5NbpdjXT4Hb3z7DcPxH3XRwG_4",
  authDomain: "vaulty-fcc8a.firebaseapp.com",
  projectId: "vaulty-fcc8a",
  storageBucket: "vaulty-fcc8a.firebasestorage.app",
  messagingSenderId: "275443790069",
  appId: "1:275443790069:web:6a47d445eba9fcf04fd5bc",
  measurementId: "G-FN32STDKCT"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();