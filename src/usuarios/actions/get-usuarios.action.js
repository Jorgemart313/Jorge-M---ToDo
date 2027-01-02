import { todoApi } from "@/shared/api/todo.api";

export const getUsuarios = async () => {
  const { data } = await todoApi.get("/usuarios");
  return data;
};
