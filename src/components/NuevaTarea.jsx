import { useState } from "react";

const NuevaTarea = ({ onAgregar }) => {
  const [texto, setTexto] = useState("");
  const [error, setError] = useState("");

  const enviar = (evento) => {
    evento.preventDefault();
    const limpio = texto.trim();
    if (!limpio) return setError("Es obligatorio");
    if (limpio.length > 100) return setError("Maximo de 100 caracteres");
    setError("");
    onAgregar(limpio);
    setTexto("");
  };

  return (
    <div>
      {error && <p className="error">{error}</p>}

      <form onSubmit={enviar}>
        <input
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
        />
        <button>Agregar</button>
      </form>
    </div>
  );
};

export default NuevaTarea;
