import { Link, useOutletContext } from "react-router-dom";
import { useTareaDeURL } from "../../hooks/useTareaDeURL";

export const DetallePage = () => {
  const { tareas } = useOutletContext();
  const { tarea } = useTareaDeURL(tareas);
  if (!tarea) return <p>No Existe</p>;

  return (
    <div>
      <p className="NombredeTarea">{tarea.nombre}</p>
      <p className="Detalle">Tarea: {tarea.nombre}</p>
      <Link to="/">Volver</Link>
    </div>
  );
};
