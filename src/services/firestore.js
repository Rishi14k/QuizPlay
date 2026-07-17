import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";

export const testFirebase = async () => {
  try {
    await addDoc(collection(db, "test"), {
      name: "Rishi",
      message: "Firebase Connected",
    });

    console.log("Firebase Connected Successfully");
  } catch (error) {
    console.log("Error code:", error.code);
    console.log("Error message:", error.message);
  }
};
