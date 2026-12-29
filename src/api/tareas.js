// src/api/tareas.js
import { api } from "./cliente";

export const listar = () => api.get("/tareas").then((r) => r.data);

export const crear = (nombre, usuarioId) =>
  api
    .post("/tareas", { id: Date.now(), nombre, hecha: false, usuarioId })
    .then((r) => r.data);

export const actualizar = (id, cambios) =>
  api.patch(`/tareas/${id}`, cambios).then((r) => r.data);

export const reemplazar = (tarea) =>
  api.put(`/tareas/${tarea.id}`, tarea).then((r) => r.data);

export const borrar = (id) => api.delete(`/tareas/${id}`);
