import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, setDoc, getDocs, onSnapshot, deleteDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDSQE2Ysc14Qx3GsyETYGDd5mqu4HkAUjo",
  authDomain: "kiris-genealogia.firebaseapp.com",
  projectId: "kiris-genealogia",
  storageBucket: "kiris-genealogia.firebasestorage.app",
  messagingSenderId: "842320330239",
  appId: "1:842320330239:web:77019ffaba4a75903b3bca"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Save all birds to Firestore
export async function saveBirdsToFirestore(birds) {
  try {
    for (const bird of birds) {
      await setDoc(doc(db, "birds", bird.id), bird);
    }
  } catch (e) {
    console.error("Error saving birds:", e);
  }
}

// Load all birds from Firestore
export async function loadBirdsFromFirestore() {
  try {
    const snapshot = await getDocs(collection(db, "birds"));
    const birds = [];
    snapshot.forEach(doc => birds.push(doc.data()));
    return birds;
  } catch (e) {
    console.error("Error loading birds:", e);
    return null;
  }
}

// Save single bird
export async function saveBird(bird) {
  try {
    await setDoc(doc(db, "birds", bird.id), bird);
  } catch (e) {
    console.error("Error saving bird:", e);
  }
}
