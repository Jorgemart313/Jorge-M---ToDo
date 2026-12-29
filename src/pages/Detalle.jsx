import { useParams, Link } from "react-router-dom";

const DetalleTarea = ({ tareas }) => {
  const { id } = useParams();
  const tarea = tareas.find((t) => t.id === Number(id));
  if (!tarea) return <p>No Existe</p>;

  return (
    <div>
      <p className="NombredeTarea">{tarea.nombre}</p>
      <p className="Detalle">Tarea: {tarea.nombre}</p>
      <Link to="/">Volver</Link>
    </div>
  );
};

export default DetalleTarea;
