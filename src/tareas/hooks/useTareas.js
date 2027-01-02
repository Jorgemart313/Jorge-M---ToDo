import { useCargar } from "@/shared/hooks/useCargar";
import { getTareas } from "../actions/get-tareas.action";
import { crearTarea } from "../actions/crear-tarea.action";
import { actualizarTarea } from "../actions/actualizar-tarea.action";
import { borrarTarea } from "../actions/borrar-tarea.action";

//! Todo lo que tiene que ver con las tareas
export const useTareas = () => {
  // GET: al abrir la página
  const {
    datos: tareas,
    setDatos: setTareas,
    cargando,
    error,
  } = useCargar(getTareas, "No se pudo cargar");

  const reemplazarEnLista = (cambiada) => {
    setTareas((prev) => prev.map((t) => (t.id === cambiada.id ? cambiada : t)));
  };

  // POST
  const handleAgregar = async (nombre, usuarioId) => {
    const nueva = await crearTarea(nombre, usuarioId);
    setTareas((prev) => [...prev, nueva]);
  };

  // PATCH
  const handleToggle = async (id) => {
    const actual = tareas.find((t) => t.id === id);
    reemplazarEnLista(await actualizarTarea(id, { hecha: !actual.hecha }));
  };

  const handleEditar = async (id, nombre) => {
    reemplazarEnLista(await actualizarTarea(id, { nombre }));
  };

  // DELETE
  const handleBorrar = async (id) => {
    if (!window.confirm("Seguro que quieres borrarlo?")) return;
    await borrarTarea(id);
    setTareas((prev) => prev.filter((t) => t.id !== id));
  };

  return {
    //properties
    tareas,
    cargando,
    error,
    //methods
    handleAgregar,
    handleToggle,
    handleEditar,
    handleBorrar,
  };
};
