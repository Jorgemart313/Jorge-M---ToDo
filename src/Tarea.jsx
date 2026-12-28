import { Link } from "react-router-dom";

const Tarea = ({ nombre, hecha, id, onBorrar, onToggle }) => {
  return (
    <li className={hecha ? "hecha" : ""}>
      <input
        type="checkbox"
        checked={hecha}
        onChange={() => {
          onToggle(id);
        }}
      ></input>{" "}
      <Link to={`/tareas/${id}`}>{nombre}</Link>
      <button
        className="borrar"
        onClick={() => {
          onBorrar(id);
        }}
      >
        Borrar
      </button>
    </li>
  );
};

export default Tarea;
