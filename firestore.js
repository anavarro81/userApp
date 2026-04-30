import { getDocs, collection } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore.js";
import { db } from "./config.js";

export const getUsers = async () => {
  
    let querySnapshot = null;

  try {
    querySnapshot = await getDocs(collection(db, "userData"));
    return querySnapshot

  } catch (error) {
    console.error("Error al recuperar las tareas ", error);
    return;
  }


    
}
