import { useEffect, useState } from "react";
import { listar } from "../api/usuarios";
//--------------------------------------
export const useUsuarios = () => {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    listar()
      .then(setUsuarios)
      .catch(() => setError("No se pudo cargar el Usuario"))
      .finally(() => setCargando(false));
  }, []);
  return { usuarios, cargando, error };
};
