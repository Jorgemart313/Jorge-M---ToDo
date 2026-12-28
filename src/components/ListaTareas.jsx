import Tarea from "./Tarea";

const ListaDeTareas = ({ tareas, onBorrar, onToggle }) => {
  if (tareas.length === 0) {
    return <p>Sin Tareas</p>;
  }
  return (
    <div>
      <ul>
        {tareas.map((tarea) => (
          <Tarea
            key={tarea.id}
            id={tarea.id}
            nombre={tarea.nombre}
            hecha={tarea.hecha}
            onBorrar={onBorrar}
            onToggle={onToggle}
          />
        ))}
      </ul>
    </div>
  );
};

export default ListaDeTareas;
