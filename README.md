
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
