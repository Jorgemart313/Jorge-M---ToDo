import { todoApi } from "@/shared/api/todo.api";

export const crearTarea = async (nombre, usuarioId) => {
  const { data } = await todoApi.post("/tareas", {
    id: Date.now(),
    nombre,
    hecha: false,
    usuarioId,
  });
  return data;
};
