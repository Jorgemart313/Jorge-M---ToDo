import { todoApi } from "@/shared/api/todo.api";

// hecha: true, false o undefined (todas). axios arma el ?hecha=
export const getTareas = async (hecha) => {
  const { data } = await todoApi.get("/tareas", { params: { hecha } });
  return data;
};
