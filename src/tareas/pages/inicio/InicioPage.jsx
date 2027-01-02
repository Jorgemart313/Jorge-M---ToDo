import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { Filtros } from "../../components/Filtros";
import { ListaTareas } from "../../components/ListaTareas";
import { NuevaTarea } from "../../components/NuevaTarea";
import { useTareasFiltradas } from "../../hooks/useTareasFiltradas";

export const InicioPage = () => {
  const { tareas, usuario, handleAgregar, handleBorrar, handleToggle } =
    useOutletContext();
  const [hecha, setHecha] = useState(undefined);
  const { filtradas, error } = useTareasFiltradas(hecha, tareas);

  const misTareas = filtradas.filter((t) => t.usuarioId === usuario?.id);

  return (
    <>
      {/* Filtros */}
      <Filtros hecha={hecha} onFiltrar={setHecha} />
      {error && <p className="error">{error}</p>}

      {/* Lista */}
      <ListaTareas
        tareas={misTareas}
        onBorrar={handleBorrar}
        onToggle={handleToggle}
      />
      <hr />

      {/* Formulario */}
      <NuevaTarea onAgregar={(nombre) => handleAgregar(nombre, usuario?.id)} />
    </>
  );
};
