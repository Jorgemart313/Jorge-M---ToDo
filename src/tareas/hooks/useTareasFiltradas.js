import { useEffect, useState } from "react";
import { getTareas } from "../actions/get-tareas.action";

//! Pide a la API las tareas del filtro elegido.
//! Vuelve a pedirlas si cambia el filtro o la lista (crear, marcar, borrar)
export const useTareasFiltradas = (hecha, tareas) => {
  const [filtradas, setFiltradas] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    let vigente = true; // ignora respuestas viejas
    getTareas(hecha)
      .then((datos) => {
        if (!vigente) return;
        setFiltradas(datos);
        setError(null);
      })
      .catch(() => vigente && setError("No se pudo filtrar"));
    return () => {
      vigente = false;
    };
  }, [hecha, tareas]);

  return {
    //properties
    filtradas,
    error,
  };
};
