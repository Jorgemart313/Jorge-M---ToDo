# To-Do con React

Lista de tareas por usuario, con React, React Router, axios y una API simulada con json-server.

## Cómo correrlo

Necesitas Node 24. En la carpeta del proyecto:

```bash
npm install
```

Se usan **dos terminales**.

Terminal 1, la API (puerto 3001):

```bash
npx json-server src/db.json --port 3001
```

Terminal 2, la app:

```bash
npm run dev
```

Abre http://localhost:5173

Se usa json-server 1.0 beta (en clase se mencionó la 0.17.4). Los `id` son texto.

## Uso

1. En **Usuarios**, elige una persona con "Cambiar".
2. En **Inicio** verás solo sus tareas. Puedes crear, marcar como hecha, ver el detalle, editar y borrar.

Al recargar la página se olvida el usuario elegido.

## Token de prueba

Para ver el header `Authorization` en Network, escribe en la consola del navegador y recarga:

```js
localStorage.setItem("token", "demo");
```

## Carpetas

- `src/api/`: cliente de axios (con los dos interceptores) y funciones de la API.
- `src/hooks/`: `useTareas` y `useUsuarios`.
- `src/components/`: lista, tarea y formulario.
- `src/pages/`: detalle, editar y usuarios.

## Despliegue

La versión desplegada no carga datos: la API solo corre en local.
https://jorgem-todo.vercel.app/

## Uso de IA

Usé Claude code para que me explicara los conceptos y revisara mi código. El CSS, parte de este README
