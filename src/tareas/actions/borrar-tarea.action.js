import { todoApi } from "@/shared/api/todo.api";

export const borrarTarea = async (id) => {
  await todoApi.delete(`/tareas/${id}`);
};
