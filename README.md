## 📌 Rama: `panel_admin_animales_y_solicitudes`

### ¿Por qué se creó esta rama?
Se ha creado esta rama a partir de la principal (`main`) con el propósito de implementar y probar las funcionalidades relacionadas al rol del usuario "administrador", que vendría siendo la persona de la fundación encargada de publicar y actualizar a las mascotas que se listan en la página para adopciones. El objetivo de aislar este desarrollo en una rama dedicada es:
- Implementar y probar las nuevas funcionalidades de **Gestión administrativa** sin afectar la estabilidad del código de la rama `main`, ni interferir con los cambios que realizan las demás integrantes del equipo.

---

## 📖 Historia de Usuario HU-01:

- **Autor / Responsable:** Lindsey Jennifer Acourtt Tolosa
- **Rama:** `panel_admin_animales_y_solicitudes`
- **Descripción:**
  > *"Como administrador, quisiera poder tener una sección dedicada a revisar y actualizar la información de las mascotas que se encuentran disponibles para adopción, con el propósito de que el público objetivo encuentre siempre la información actualizada."*

### Criterios de aceptación cumplidos:
- Para poder acceder a la función de actualización de información del perfil de una mascota, un administrador debe iniciar sesión al panel de administración.
- Los administradores de la fundación de adopciones solo pueden ser registrados por los administradores del sitio web.  
- Si un usuario olvidó la contraseña, debe solicitar ayuda a un administrador del sitio web.  
- Dado que un administrador del sitio de adopciones ingresa su usuario y contraseña de forma correctas, al dar click en "iniciar sesión", deberá ser redirigido al panel de administrador.  
- El panel de administrador debe ser accesible solo si se ha iniciado sesión.
- El administrador de la fundación deben poder cerrar sesión.
- Al iniciar sesión, verán una lista de todos sus animales publicados, con un resumen de sus datos (Nombre, especie y edad) y la opción de editar la información de la mascota.
- Al seleccionar la opción de edición, se mostrará la información actual en versión editable, para que el administrador de la fundación haga los cambios pertinentes y pueda guardar los cambios. 

---

## 📖 Historia de Usuario HU-02:

- **Autor / Responsable:** Lindsey Jennifer Acourtt Tolosa
- **Rama:** `panel_admin_animales_y_solicitudes`
- **Descripción:**
  > *"Como administrador, quisiera poder agregar nuevas mascotas al sitio web, y retirar aquellas que ya han sido adoptadas, esto permitirá brindar una nueva oportunidad a las mascotas que lo necesiten al tener visibilidad en la página. "*

### Criterios de aceptación cumplidos:
- Para acceder a esta funcionalidad, el administrador de la fundación debe iniciar sesión.
- Al iniciar sesión, en la lista de animales, además de encontrar el botón de edición, también encontrará un botón de eliminación.
- Al comienzo de la lista debe haber un botón de agregar mascota.
- Al seleccionar el botón de agregar mascota, el usuario verá un formulario en donde debe rellenar los datos de la nueva mascota y guardar los cambios. 
- También podrá eliminar una mascota desde la página de su propia edición. 

---

## Acceso al panel administrador 

Se accede mediante la ruta:

```/login```

Las credenciales son:
* Usuario: myadmin
* Contraseña: myadmin

Una vez ingresada las credenciales, se puede ingresar a las siguiente rutas:

```/admin-mascotas```
Lista de todas las mascotas, con la opción de crear mascota nueva, editar o eliminar una mascota.

```/admin-mascotas/editar/:id```
Página dedicada a editar la información de una mascota ya existente.

```/admin-mascotas/agregar```
Página dedicada a crear una nueva mascota para publicar. 

---

## 📖 Historia de Usuario HU-03:

- **Autor / Responsable:** Lindsey Jennifer Acourtt Tolosa
- **Rama:** `panel_admin_animales_y_solicitudes`
- **Descripción:**
  > *"Como visitante o posible adoptante me gustaría ver un botón "Compartir" en el perfil del animal en WhatsApp para poder compartirlo fácilmente con mi familia o amigos que puedan estar interesados en adoptarlo."*

### Criterios de aceptación cumplidos:
- Debe haber un botón visible "Compartir en WhatsApp" en la página del perfil del animal.
- Al hacer clic se abre WhatsApp con un mensaje ya prellenado que contendrá el nombre del animal junto con su enlace.
- No interfiere en absoluto con el proceso regular de adopción y no muestra ningún error aun cuando se cancele el compartir en WhatsApp.

---

## 📝 Historial de Commits Realizados

A continuación se detallan los commits registrados en la rama `panel_admin_animales_y_solicitudes`:

| Hash | Fecha | Mensaje | Descripción técnica del cambio |
| :--- | :--- | :--- | :--- |
| `a380041` | 2026-11-29 | `Panel Administración` | Base del panel de administración (12 archivos modificados): página de inicio de sesión (aún sin autenticación), tabla de mascotas en `/admin-mascotas` con su propio `Header`, componente reutilizable `Button_Redirect`, rutas nuevas en `App.jsx` y estructura inicial de la página de edición. |
| `384aaa3` | 2026-11-29 | `Funciones de Agregar y Actualizar Mascotas actualizadas` | Creación del formulario compartido `AnimalForm` con validaciones y vista previa de la foto, página para agregar mascotas y edición funcional con opción de eliminar. Se añadieron `createAnimal`, `updateAnimal` y `deleteAnimal` en `services/api.js`, se mejoró el manejo de errores y se organizaron las rutas bajo `/admin-mascotas`. |
| `4701a2d` | 2026-11-29 | `Función Eliminar mascota` | Activación del botón de eliminar en la tabla de mascotas, con confirmación previa, actualización de la lista sin recargar la página, bloqueo de los botones durante el borrado y mensaje de error si la operación falla. |
| `3f67ae4` | 2026-11-29 | `Protección de rutas de admin` | Inicio de sesión conectado a la API, almacenamiento del token en `localStorage`, componente `ProtectedRoute` para restringir las rutas de administración, envío del token en las peticiones protegidas, redirección al login cuando la sesión no es válida y funcionamiento del botón **Cerrar Sesión**. |
| `fd5ecf1` | 2026-11-29 | `Funcionalidad Compartir mascota por whatsapp` | Creación del componente `ShareWhatsAppButton`, que genera un enlace de WhatsApp con un mensaje prellenado con el nombre de la mascota y el link de su perfil, e integración del botón en el `Body` de `AnimalProfilePage`. Permite elegir el destinatario tanto en computador como en celular. |

---

