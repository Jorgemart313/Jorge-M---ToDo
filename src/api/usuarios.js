import { api } from "./cliente";

export const listar = () => api.get("/usuarios").then((r) => r.data);
