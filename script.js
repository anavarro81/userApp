import { formTags } from "./data.js";
import { storageAPI } from "./storageAPI.js";
import {
  createForm,
  handleReset,
  handleSubmit,
  validateFullName,
  validateAge,
  createUserCards,
} from "./form.js";

import { getUsers } from "./firestore.js";

// enviar el elemento padre para que haga el appendChild.

const initForm = async () => {
  createForm(formTags);

  const usersLS = storageAPI.getUsersArray();

  const usersFS = await getUsers();
  let fireStorageUsers = usersFS.docs.map((fr) => {
    const { fullName, age } = fr.data();
    return { fullName, age, source: "firestore" };
  });

  const usersData = [...usersLS, ...fireStorageUsers];

  createUserCards(usersData);
};

window.onload = initForm;
