import { todoApi } from "@/shared/api/todo.api";

export const actualizarTarea = async (id, cambios) => {
  const { data } = await todoApi.patch(`/tareas/${id}`, cambios);
  return data;
};
