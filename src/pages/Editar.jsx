import { useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

export const Editar = ({ tareas, onEditar }) => {
  const { id } = useParams();
  const tarea = tareas.find((t) => t.id === Number(id));
  const [texto, setTexto] = useState(tarea?.nombre ?? "");
  const navigate = useNavigate();

  const guardar = (evento) => {
    evento.preventDefault();
    if (!texto.trim()) return;
    onEditar(Number(id), texto.trim());
    navigate("/");
  };

  return (
    <div>
      <h2>Edita tu tarea</h2>
      <form onSubmit={guardar}>
        <input
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
        />
        <button>Guardar</button>
      </form>
    </div>
  );
};
