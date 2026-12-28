import { useEffect, useState } from "react";
import { listar, crear, actualizar, borrar } from "../api/tareas";

//! Todo lo que tiene que ver con las tareas
export const useTareas = () => {
  const [tareas, setTareas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  // GET: al abrir la página
  useEffect(() => {
    listar()
      .then(setTareas)
      .catch(() => setError("No se pudo cargar"))
      .finally(() => setCargando(false));
  }, []);

  // POST
  const agregarTarea = (nombre, usuarioId) =>
    crear(nombre, usuarioId).then((nueva) =>
      setTareas((prev) => [...prev, nueva]),
    );

  // PATCH
  const toggleTarea = (id) => {
    const actual = tareas.find((t) => t.id === id);
    actualizar(id, { hecha: !actual.hecha }).then((cambiada) =>
      setTareas((prev) => prev.map((t) => (t.id === id ? cambiada : t))),
    );
  };

  const editarTarea = (id, nombre) =>
    actualizar(id, { nombre }).then((cambiada) =>
      setTareas((prev) =>
        prev.map((tare) => (tare.id === id ? cambiada : tare)),
      ),
    );

  // DELETE
  const borrarTarea = (id) => {
    if (!window.confirm("Seguro que quieres borrarlo?")) return;
    borrar(id).then(() => setTareas((prev) => prev.filter((t) => t.id !== id)));
  };

  return {
    tareas,
    cargando,
    error,
    agregarTarea,
    toggleTarea,
    borrarTarea,
    editarTarea,
  };
};
