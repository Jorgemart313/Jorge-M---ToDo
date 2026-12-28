//! Imports varios
import ListaDeTareas from "./ListaTareas";
import tareasIniciales from "./Tareas";
import NuevaTarea from "./NuevaTarea";
import { useLocalStorage } from "./useLocalStorage";
import { Routes, Route } from "react-router-dom";
import DetalleTarea from "./Detalle";

//! App principal

//!===============================
const App = () => {
  //------------------------
  const [tareas, setTareas] = useLocalStorage("tareas", tareasIniciales);
  //------------------------
  const borrarTarea = (id) => {
    if (!window.confirm("Seguro que quieres borrarlo?")) return;
    setTareas(
      tareas.filter((tarea) => {
        return tarea.id !== id;
      }),
    );
  };
  //------------------------
  const toggleTarea = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id
          ? {
              ...tarea,
              hecha: !tarea.hecha,
            }
          : tarea,
      ),
    );
  };
  //------------------------
  const agregarTarea = (nombre) => {
    const nueva = { id: Date.now(), nombre: nombre, hecha: false };
    setTareas([...tareas, nueva]);
  };
  //------------------------
  return (
    <div>
      <h1>Lista de Tareas</h1>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <ListaDeTareas
                tareas={tareas}
                onBorrar={borrarTarea}
                onToggle={toggleTarea}
              />
              <hr />
              <NuevaTarea onAgregar={agregarTarea} />
            </>
          }
        />
        <Route path="/tareas/:id" element={<DetalleTarea tareas={tareas} />} />
        <Route path="*" element={<p>Pagina no Encontrada</p>} />
      </Routes>
    </div>
  );
};
//!===============================

export default App;
