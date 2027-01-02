import { useCargar } from "@/shared/hooks/useCargar";
import { getUsuarios } from "../actions/get-usuarios.action";

export const useUsuarios = () => {
  const { datos, cargando, error } = useCargar(
    getUsuarios,
    "No se pudo cargar el Usuario",
  );

  return {
    //properties
    usuarios: datos,
    cargando,
    error,
  };
};
