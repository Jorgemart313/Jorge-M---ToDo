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

Las tareas se guardan en memoria: al reiniciar la API, la lista vuelve a empezar vacía. `src/db.json` es de la versión anterior (con json-server) y ya no se usa.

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
