# To-Do con React

Lista de tareas por usuario, con React, React Router, axios y una API propia en Spring Boot (repositorio `todo-api`).

## Cómo correrlo

Necesitas Node 24 y la API `todo-api` corriendo en el puerto 8080.

Terminal 1, en la carpeta de `todo-api`:

```bash
./mvnw spring-boot:run
```

Terminal 2, en esta carpeta:

```bash
npm install
npm run dev
```

Abre http://localhost:5173

Las tareas se guardan en memoria: al reiniciar la API, la lista vuelve a empezar vacía. `sinUso/db.json` es de la versión anterior (con json-server) y ya no se usa.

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

Ordenado por tema (feature):

- `src/App.jsx`: solo carga el router.
- `src/router/`: todas las rutas.
- `src/tareas/`: `actions` (llamadas a la API), `components`, `hooks` y `pages`.
- `src/usuarios/`: `actions`, `hooks` y `pages`.
- `src/shared/`: lo que usan todos: cliente de axios, encabezado, menú, layout y `useCargar`.

`@` es un atajo a `src` (está en `vite.config.js` y `jsconfig.json`).

## Despliegue

La versión desplegada no carga datos: la API solo corre en local.
https://jorgem-todo.vercel.app/

## Uso de IA

Usé Claude Code para que me explicara los conceptos y revisara mi código.

También hizo directamente: el CSS, parte de este README, la organización del código (carpetas, hooks y componentes) y los filtros Todas / Pendientes / Hechas en la API
