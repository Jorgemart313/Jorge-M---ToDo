import { useParams, Link } from "react-router-dom";

const DetalleTarea = ({ tareas }) => {
  const { id } = useParams();
  const tarea = tareas.find((t) => t.id === Number(id));
  if (!tarea) return <p>No Existe</p>;

  return (
    <div>
      <p className="NombredeTarea">{tarea.nombre}</p>
      <p className="Detalle">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Dignissimos
        consequatur aliquid eaque dolorum repellat cum debitis accusamus, magnam
        magni, ullam unde id recusandae alias natus veniam. Commodi aut tempore
        nam.
      </p>
      <Link to="/">Volver</Link>
    </div>
  );
};

export default DetalleTarea;
