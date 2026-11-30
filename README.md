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

## 📝 Historial de Commits Realizados para HU-01, HU-02 y HU-03

A continuación se detallan los commits registrados en la rama `panel_admin_animales_y_solicitudes`:

| Hash | Fecha | Mensaje | Descripción técnica del cambio |
| :--- | :--- | :--- | :--- |
| `a380041` | 2026-11-29 | `Panel Administración` | Base del panel de administración (12 archivos modificados): página de inicio de sesión (aún sin autenticación), tabla de mascotas en `/admin-mascotas` con su propio `Header`, componente reutilizable `Button_Redirect`, rutas nuevas en `App.jsx` y estructura inicial de la página de edición. |
| `384aaa3` | 2026-11-29 | `Funciones de Agregar y Actualizar Mascotas actualizadas` | Creación del formulario compartido `AnimalForm` con validaciones y vista previa de la foto, página para agregar mascotas y edición funcional con opción de eliminar. Se añadieron `createAnimal`, `updateAnimal` y `deleteAnimal` en `services/api.js`, se mejoró el manejo de errores y se organizaron las rutas bajo `/admin-mascotas`. |
| `4701a2d` | 2026-11-29 | `Función Eliminar mascota` | Activación del botón de eliminar en la tabla de mascotas, con confirmación previa, actualización de la lista sin recargar la página, bloqueo de los botones durante el borrado y mensaje de error si la operación falla. |
| `3f67ae4` | 2026-11-29 | `Protección de rutas de admin` | Inicio de sesión conectado a la API, almacenamiento del token en `localStorage`, componente `ProtectedRoute` para restringir las rutas de administración, envío del token en las peticiones protegidas, redirección al login cuando la sesión no es válida y funcionamiento del botón **Cerrar Sesión**. |

---

## 📌 Rama: `animales_favoritos`

### ¿Por qué se creó esta rama?
Se creó la rama independiente `animales_favoritos` a partir de la rama principal (`main`) siguiendo buenas prácticas de control de versiones y trabajo colaborativo en Git. El objetivo de aislar este desarrollo en una rama dedicada es:
- Implementar y probar la nueva funcionalidad de **Lista de Favoritos** sin afectar la estabilidad del código en producción ni interferir con los cambios que realizan las demás integrantes del equipo en sus propias historias de usuario.
- Facilitar la revisión de código (*Pull Request*) antes de integrar la funcionalidad al flujo principal del proyecto.

---

## 📖 Historia de Usuario Implementada HU-04

- **Autor / Responsable:** Elkin Dainover Jiménez Gómez
- **Rama:** `animales_favoritos`
- **Descripción:**
  > *"Como persona interesada en adoptar, quiero guardar los perfiles de los animales que me llaman la atención en una lista de favoritos para compararlos con calma y decidir a cuál postularme."*

### Criterios de aceptación cumplidos:
- El usuario puede marcar o desmarcar cualquier perro o gato como favorito desde su tarjeta de presentación mediante un ícono de estrella.
- La selección se almacena de forma persistente en el navegador utilizando `localStorage` y un contexto global de React.
- Existe una vista dedicada accesible desde la ruta `/favoritos` y desde la barra de navegación principal (tanto en versión escritorio como en el menú móvil) para consultar y comparar las mascotas guardadas.

---

## 📝 Historial de Commits Realizados para HU-04

A continuación se detallan los commits registrados en la rama `animales_favoritos`:

| Hash | Fecha | Mensaje | Descripción técnica del cambio |
| :--- | :--- | :--- | :--- |
| `f73ff02` | 2026-11-23 | `agg condicional por si el endpoint devuelve array u objeto` | Se robusteció la función `getAllAnimals` para procesar correctamente la respuesta de la API tanto si llega como arreglo (`array`) o como objeto con propiedad `results`, retornando `[]` ante respuestas inválidas y actualizando el `lockfile` de dependencias. |
| `9f448b3` | 2026-11-23 | `favoritesPages config` | Implementación principal de **Mis Favoritos** (7 archivos modificados): creación del contexto global con persistencia en `localStorage`, configuración de la ruta `/favoritos`, creación de la página de favoritos, enlace en el `Header` (escritorio y móvil) e integración del botón estrella en las tarjetas de animales. |
| `396c0d7` | 2026-11-23 | `filtros` | Ajuste menor en los comentarios internos de la sección de filtros dentro del componente `Body.jsx` sin alterar la lógica funcional. |
| `4b2a098` | 2026-11-23 | `allfiltres` | Refinamiento de comentarios en el módulo de filtros de la página de adopción, dejando explícitas las categorías disponibles (*todos*, *perros*, *gatos*). |
| `a132852` | 2026-11-24 | `correciones mis favoritos body` | Limpieza y depuración del componente `Body` de adopciones, eliminando comentarios residuales en el JSX para mejorar la legibilidad del código antes del despliegue remoto. |

---

# 📌 Rama: `historias-milenaa`

## ¿Por qué se creó esta rama?

Se creó la rama independiente `historias-milenaa` a partir de la rama principal (`main`) siguiendo buenas prácticas de control de versiones y trabajo colaborativo en Git. El objetivo de aislar este desarrollo en una rama dedicada es:

* Implementar y probar la funcionalidad del contador de mascotas y el estado visual en la sección de adopción sin afectar la estabilidad del código en producción ni interferir con los cambios que realizan los demás integrantes del equipo en sus propias historias de usuario.
* Facilitar la revisión de código (*Pull Request*) antes de integrar la funcionalidad al flujo principal del proyecto.

---

## 📖 Historia de Usuario Implementada HU-05

* **Autor / Responsable:** Milena Pérez
* **Rama:** `historias-milenaa`
* **Descripción:**
  > *"Como persona interesada en adoptar, quiero ver un contador de mascotas disponibles y el estado de adopción en la galería y tarjetas para identificar rápidamente cuántas opciones hay y su disponibilidad."*

**Criterios de aceptación cumplidos:**

* El usuario puede visualizar el contador de mascotas en la sección de filtros/adopción según la categoría seleccionada.
* Se muestra información clara sobre el estado de adopción tanto en los filtros como en la etiqueta visual de las tarjetas de adopción.
* La respuesta del servicio de animales se maneja de forma segura sin romper la vista si el endpoint devuelve un arreglo o un objeto.

---

## 📝 Historial de Commits Realizados

A continuación se detallan los commits registrados en la rama `historias-milenaa`:

| Hash | Fecha | Mensaje | Descripción técnica del cambio |
| :--- | :--- | :--- | :--- |
| `3e8b4d3` | `2026-11-29` | `feat: agrega etiqueta visual de estado en tarjetas de adopcion` | Se incorporó una etiqueta visual para mostrar el estado de adopción directamente en las tarjetas de animales. |
| `0212cc9` | `2026-11-28` | `feat: agrega contador y estado activo en filtros de adopcion` | Se añadió el contador de mascotas y el indicador de estado activo en los filtros de la página de adopción. |
| `f73ff02` | `2026-11-23` | `agg condicional por si el endpoint devuelve array u objeto` | Se ajustó el manejo de datos para soportar respuestas del endpoint tanto en formato arreglo como en formato objeto. |
| `1212dd0` | `2026-06-07` | `Update título y favicon` | Se actualizó el título de la aplicación y el ícono (`favicon`) en la configuración del proyecto. |
| `08be08b` | `2026-06-07` | `Corrección en buildPayload` | Se corrigió la construcción del *payload* en el envío de datos hacia el backend. |
| `d3e081e` | `2026-06-07` | `Correccion de endpoints URLs` | Se corrigieron las rutas/URLs de los endpoints configurados para la comunicación con la API. |
| `8cecff4` | `2026-06-07` | `Update api.js` | Se actualizaron las llamadas y configuración de peticiones en `api.js`. |
| `b20f2f0` | `2026-06-07` | `Update Body.jsx` | Se realizaron ajustes en el componente `Body.jsx` para adaptar la vista a los datos recibidos. |
| `0d748ac` | `2026-06-07` | `Animals` | Se trabajó en la lógica y visualización de animales dentro del flujo del frontend. |
| `86fa161` | `2026-06-07` | `Updated GET ANIMALS URL` | Se actualizó la URL del endpoint encargado de obtener el listado de animales. |

