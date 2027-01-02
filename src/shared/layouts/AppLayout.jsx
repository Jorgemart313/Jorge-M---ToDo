import { useState } from "react";
import { Outlet } from "react-router-dom";
import { CustomHeader } from "@/shared/components/CustomHeader";
import { Menu } from "@/shared/components/Menu";
import { useTareas } from "@/tareas/hooks/useTareas";

//! Lo que se ve en todas las páginas. <Outlet /> es el hueco de cada página
export const AppLayout = () => {
  const [usuario, setUsuario] = useState(null);
  const { cargando, error, ...tareasState } = useTareas();

  if (cargando) return <p>Cargando...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <CustomHeader title="App Lista de Tareas" usuario={usuario} />
      <Menu />

      {/* Las páginas leen esto con useOutletContext() */}
      <Outlet context={{ usuario, setUsuario, ...tareasState }} />
    </div>
  );
};
