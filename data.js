// Objeto que contiene parametizada toda la información del formulario

export const formTags = [
  {
    tag: "form",
    attributes: [{ name: "id", value: "register-form" }],
    parentNode: "form-container",
  },
  {
    tag: "h2",
    textNode: "Agregar usuario",
    parentNode: "register-form",
  },

  {
    tag: "div",
    attributes: [
      { name: "class", value: "form-group" },
      { name: "id", value: "form-group-1" },
    ],
    parentNode: "register-form",
  },

  {
    tag: "label",
    attributes: [{ name: "for", value: "Nombre completo" }],
    textNode: "Nombre completo",
    parentNode: "form-group-1",
  },

  {
    tag: "input",
    attributes: [
      { name: "type", value: "text" },
      { name: "id", value: "fullName" },
      { name: "name", value: "fullName" },
      { name: "placeholder", value: "Ej: Juan Pérez" },
    ],
    parentNode: "form-group-1",
  },
  {
    tag: "span",
    attributes: [
      { name: "class", value: "error-message" },
      { name: "id", value: "error-fullName" },
    ],
    textNode: "Debe informare nombre y un apellido",
    parentNode: "form-group-1",
  },

  {
    tag: "div",
    attributes: [
      { name: "class", value: "form-group" },
      { name: "id", value: "form-group-2" },
    ],
    parentNode: "register-form",
  },
  {
    tag: "label",
    attributes: [{ name: "for", value: "age" }],
    textNode: "Edad",
    parentNode: "form-group-2",
  },
  {
    tag: "input",
    attributes: [
      { name: "type", value: "number" },
      { name: "id", value: "age" },
      { name: "name", value: "age" },
      { name: "placeholder", value: "Ej: 25" },
    ],
    parentNode: "form-group-2",
  },
  {
    tag: "span",
    attributes: [
      { name: "class", value: "error-message" },
      { name: "id", value: "error-age" },
    ],
    textNode: "Ingresa una edad válida.",
    parentNode: "form-group-2",
  },

  //   // --- Grupo: Botones ---
  {
    tag: "div",
    attributes: [
      { name: "class", value: "button-group" },
      { name: "id", value: "button-group" },
    ],
    parentNode: "register-form",
  },
  {
    tag: "button",
    attributes: [
      { name: "type", value: "button" },
      { name: "class", value: "btn-submit" },
      { name: "id", value: "btn-submit" },
    ],
    textNode: "Enviar",
    parentNode: "button-group",
  },
  {
    tag: "button",
    attributes: [
      { name: "type", value: "reset" },
      { name: "class", value: "btn-reset" },
      { name: "id", value: "btn-reset" },
    ],
    textNode: "Limpiar",
    parentNode: "button-group",
  },
];
