import { useState } from "react";

export const NuevaTarea = ({ onAgregar }) => {
  const [texto, setTexto] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (evento) => {
    evento.preventDefault();
    const limpio = texto.trim();
    if (!limpio) return setError("Es obligatorio");
    if (limpio.length > 100) return setError("Maximo de 100 caracteres");
    setError("");

    try {
      await onAgregar(limpio);
      setTexto("");
    } catch (e) {
      setError(e.response?.data?.error ?? "No se pudo guardar la tarea");
    }
  };

  return (
    <div>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
        />
        <button>Agregar</button>
      </form>
    </div>
  );
};
