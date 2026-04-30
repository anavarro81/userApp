



# User App — Documentación del proyecto


Pequeña aplicación front-end para registrar y listar usuarios. Usa DOM dinámico para generar el formulario, almacena datos en `localStorage` y recupera también usuarios desde Firestore (Firebase).

Estructura de archivos
----------------------

- `index.html`: Punto de entrada. Carga `styles.css` y el módulo `script.js`.
- `styles.css`: Estilos globales y componentes visuales.
- `script.js`: Inicializador de la aplicación. Genera el formulario, obtiene usuarios desde `localStorage` y Firestore, y renderiza las tarjetas de usuarios.
- `data.js`: Esquema `formTags` que describe la estructura del formulario (etiquetas, atributos y orden). Usado por `form.js` para construir el formulario dinámicamente.
- `form.js`: Lógica de UI del formulario: creación de elementos, validaciones (`validateFullName`, `validateAge`), manejo de eventos (`handleSubmit`, `handleReset`), renderizado de tarjetas de usuario (`createUserCards`) y notificaciones (`showToash`).
- `storageAPI.js`: API simple para interactuar con `localStorage` (set/get/remove/getUsersArray). Encapsula la clave `users`.
- `firestore.js`: Función `getUsers()` que usa la SDK de Firestore para recuperar documentos de la colección `userData`.
- `config.js`: Inicializa Firebase con `firebaseConfig` y exporta `db` (Firestore) para que `firestore.js` lo use.

Cómo funciona (flujo general)
----------------------------

1. Al cargar `index.html`, se importa `script.js` como módulo y se ejecuta `initForm` en `window.onload`.
2. `initForm` llama a `createForm(formTags)` (desde `form.js`) para construir el formulario dentro del contenedor `form-container`.
3. `storageAPI.getUsersArray()` recupera usuarios guardados localmente y los etiqueta con `source: "localStorage"`.
4. `getUsers()` (desde `firestore.js`) obtiene documentos de Firestore; cada documento se mapea a `{ fullName, age, source: 'firestore' }`.
5. `script.js` combina ambos arrays (`localStorage` + `firestore`) y llama a `createUserCards(usersData)` para renderizar las tarjetas en `user-cards-container`.
6. El usuario puede usar el formulario generado para añadir entradas. Al enviar (`handleSubmit`) se validan los campos; si son válidos, se usa `storageAPI.set()` para guardar en `localStorage`, se renderiza la tarjeta nueva y se muestra un toast de confirmación.






