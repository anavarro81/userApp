import { formTags } from "./data.js";
import { storageAPI } from "./storageAPI.js";

export const createForm = (schema) => {
  schema.forEach((t) => {
    let tag = document.createElement(t.tag);

    if (t.attributes) {
      t.attributes.forEach((atr) => {
        tag.setAttribute(atr.name, atr.value);
      });
    }

    if (t.textNode) {
      let text = document.createTextNode(t.textNode);
      tag.appendChild(text);
    }

    // Si los datos estan en el array
    if (t.dataKey) {
      let text = document.createTextNode(el[t.dataKey]);
      tag.appendChild(text);
    }

    const parent = document.getElementById(t.parentNode);

    parent.appendChild(tag);
  });

  const submitBtn = document
    .getElementById("btn-submit")
    .addEventListener("click", () => {
      handleSubmit();
    });

  const resetBtn = document
    .getElementById("btn-reset")
    .addEventListener("click", () => {
      handleReset();
    });

  const nameIpt = document
    .getElementById("fullName")
    .addEventListener("blur", () => {
      const fullName = document.getElementById("fullName").value;
      validateFullName(fullName);
    });

  const ageIpt = document.getElementById("age").addEventListener("blur", () => {
    const age = document.getElementById("age").value;
    validateAge(age);
  });
};

export const createUserCards = (data) => {
  const divContainer = document.getElementById("user-cards-container");

  if (data.length === 0) {
    const noUserP = document.createElement("p");
    const noUserPText = document.createTextNode("No existen usuarios");
    noUserP.appendChild(noUserPText);
    divContainer.classList.remove("user-grid");
    noUserP.setAttribute("class", "no-data");
    noUserP.setAttribute("id", "noUserData");
    divContainer.appendChild(noUserP);
    return;
  } else {
    const noUserP = document.getElementById("noUserData");
    if (noUserP) noUserP.remove();
  }

  data.forEach((el) => {
    console.log("Entro al forEach");

    const divUserCard = document.createElement("div");
    divUserCard.className = "user-card";

    const divUserInfo = document.createElement("div");
    divUserInfo.className = "user-info";

    const strongName = document.createElement("strong");
    const textName = document.createTextNode(el.fullName);
    strongName.appendChild(textName);

    const spanAge = document.createElement("span");
    const textAge = document.createTextNode(el.age);
    spanAge.appendChild(textAge);

    const divBadge = document.createElement("div");
    divBadge.className = "badge";
    const textBadge = document.createTextNode(el.source);
    divBadge.appendChild(textBadge);

    // Añadir clase de color según la fuente
    const src = (el.source || "").toLowerCase();
    if (src.includes("local")) divBadge.classList.add("badge--local");
    else if (src.includes("fire")) divBadge.classList.add("badge--fire");

    // Ensamblaje: avatar / info / badge (badge al final para empujar a la derecha)
    divUserInfo.appendChild(strongName);
    divUserInfo.appendChild(spanAge);

    divUserCard.appendChild(divUserInfo);
    divUserCard.appendChild(divBadge);

    divContainer.appendChild(divUserCard);
  });
};

//  Agrega eventos de validacion y submit en inputs y botones.

export const handleReset = () => {
  document.getElementById("fullName").value = "";
  document.getElementById("age").value = "";
  document.getElementById("error-fullName").style.display = "none";
  document.getElementById("error-age").style.display = "none";
};

export const handleSubmit = () => {
  const fullName = document.getElementById("fullName").value;
  const age = document.getElementById("age").value;

  if (validateFullName(fullName) && validateAge(age)) {
    storageAPI.set({ fullName, age });
    createUserCards([{ fullName, age, source: "localStorage" }]);
    handleReset();
    showToash("Usuario insertado");
  }
};

export const validateFullName = (fullName) => {
  if (!fullName || fullName.trim() == 0) {
    console.error("Nombre completo no informado");
    document.getElementById("error-fullName").style.display = "block";
    return false;
  }

  const [firstName, ...lastNames] = fullName.split(" ");

  if (!firstName) {
    console.error("Nombre no informado");
    document.getElementById("error-fullName").style.display = "block";
    return false;
  }

  if (lastNames.length == 0) {
    console.error("Al menos debe haber un apellido");
    document.getElementById("error-fullName").style.display = "block";
    return false;
  }

  document.getElementById("error-fullName").style.display = "none";
  return true;
};

export const validateAge = (age) => {
  if (!age || parseInt(age) <= 0 || parseInt(age) > 99) {
    document.getElementById("error-age").style.display = "block";
    return false;
  } else {
    document.getElementById("error-age").style.display = "none";
    return true;
  }
};
// Muestra un mensjae de confirmación cuando se inserta un nuevo usuario.
export const showToash = (message) => {
  const mainContainerEl = document.getElementById("main-container");

  const divToastEl = document.createElement("div");
  divToastEl.setAttribute("class", "toast");
  divToastEl.innerText = message;
  divToastEl.style.display = "block";
  mainContainerEl.appendChild(divToastEl);

  setTimeout(() => {
    divToastEl.remove();
  }, 3000);
};
