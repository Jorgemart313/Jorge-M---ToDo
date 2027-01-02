import { useParams } from "react-router-dom";

//! Busca la tarea que dice la URL (/tareas/:id)
export const useTareaDeURL = (tareas) => {
  const id = Number(useParams().id);
  const tarea = tareas.find((t) => t.id === id);
  return { id, tarea };
};
