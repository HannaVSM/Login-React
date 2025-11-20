# Prueba técnica – Login + Dashboard (React + TS + MUI + Tailwind)

Proyecto desarrollado con React + TypeScript, Vite, MUI, TailwindCSS y React Router.
Incluye pantalla de login con validaciones, estados de error, loading, toggles de contraseña e integración con SweetAlert2.
Autenticación simulada y redirección a una vista protegida.
La vista /albums consume la API pública JSONPlaceholder, mostrando los datos dentro de un Card con tabla estilizada.
Implementa búsqueda por título o usuario, ordenamiento por columnas, mock de usuarios con fotos y paginación incremental (“Ver más”).
Contiene diseño responsive con imágenes dedicadas para mobile/desktop y layout adaptable.
Se usa un tema MUI personalizado con color principal #713BD2 para inputs y botones.
Incluye un botón de Cerrar sesión que limpia la sesión y regresa al login.
Se agregaron rutas protegidas para evitar acceso a /albums sin autenticación previa.Login-React
Login y visualización de tabla responsive
