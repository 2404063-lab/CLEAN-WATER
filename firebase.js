import { initializeApp } from "firebase/app";
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";
import { addDoc, collection, getFirestore, setDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAdcPPRNroDYDvSan4yQIptb35GW7oDiHM",
  authDomain: "ignition-hackathon-9e5ea.firebaseapp.com",
  projectId: "ignition-hackathon-9e5ea",
  storageBucket: "ignition-hackathon-9e5ea.firebasestorage.app",
  messagingSenderId: "217674073220",
  appId: "1:217674073220:web:7dd48815f69e970eb02ed1",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signUp = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;
    await setDoc(doc(db, "users", user.uid), {
      uid: user.uid,
      name,
      authProvider: "local",
      email: user.email,
    });
  } catch (error) {
    console.log(error);
    alert(error);
  }
};

const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
  } catch (error) {
    console.log(error);
    alert(error);
  }
};

const logOut = async () => {
  await signOut(auth);
};

export { auth, db, login, signUp, logOut };
