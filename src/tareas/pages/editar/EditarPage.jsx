import { useState } from "react";
import { useNavigate, useOutletContext } from "react-router-dom";
import { useTareaDeURL } from "../../hooks/useTareaDeURL";

export const EditarPage = () => {
  const { tareas, handleEditar } = useOutletContext();
  const { id, tarea } = useTareaDeURL(tareas);
  const [texto, setTexto] = useState(tarea?.nombre ?? "");
  const navigate = useNavigate();

  const handleSubmit = (evento) => {
    evento.preventDefault();
    if (!texto.trim()) return;
    handleEditar(id, texto.trim());
    navigate("/");
  };

  return (
    <div>
      <h2>Edita tu tarea</h2>
      <form onSubmit={handleSubmit}>
        <input
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
        />
        <button>Guardar</button>
      </form>
    </div>
  );
};
