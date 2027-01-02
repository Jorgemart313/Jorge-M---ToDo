import { useEffect, useState } from "react";

//! Pide datos al montar y guarda los tres estados: datos, cargando y error
export const useCargar = (listar, mensaje) => {
  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    listar()
      .then(setDatos)
      .catch(() => setError(mensaje))
      .finally(() => setCargando(false));
  }, [listar, mensaje]);

  return { datos, setDatos, cargando, error };
};
