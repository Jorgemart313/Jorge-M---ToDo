//! Imports varios
import ListaDeTareas from "./components/ListaTareas";
import { useTareas } from "./hooks/useTareas";
import NuevaTarea from "./components/NuevaTarea";
import { Routes, Route } from "react-router-dom";
import DetalleTarea from "./pages/Detalle";
import Usuarios from "./pages/Usuarios";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import { Editar } from "./pages/Editar";

//! App principal

//!===============================
const App = () => {
  const {
    tareas,
    cargando,
    error,
    agregarTarea,
    toggleTarea,
    borrarTarea,
    editarTarea,
  } = useTareas();

  const [nroUsuario, setnroUsuario] = useState(null);

  const misTareas = tareas.filter(
    (tarea) => tarea.usuarioId === nroUsuario?.id,
  );

  if (cargando) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <h1>App Lista de Tareas</h1>
      <p className="TarjetaUsuario">Hola! {nroUsuario?.nombre}</p>
      <nav>
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/usuarios">Usuarios</NavLink>
      </nav>
      <Routes>
        <Route
          path="/usuarios"
          element={<Usuarios onElegir={setnroUsuario} />}
        />
        <Route
          path="/"
          element={
            <>
              <ListaDeTareas
                tareas={misTareas}
                onBorrar={borrarTarea}
                onToggle={toggleTarea}
              />
              <hr />
              <NuevaTarea
                onAgregar={(nombre) => {
                  agregarTarea(nombre, nroUsuario?.id);
                }}
              />
            </>
          }
        />
        <Route path="/tareas/:id" element={<DetalleTarea tareas={tareas} />} />
        <Route
          path="/tareas/:id/editar"
          element={<Editar tareas={tareas} onEditar={editarTarea} />}
        />
        <Route path="*" element={<p>Pagina no Encontrada</p>} />
      </Routes>
    </div>
  );
};
//!===============================

export default App;
