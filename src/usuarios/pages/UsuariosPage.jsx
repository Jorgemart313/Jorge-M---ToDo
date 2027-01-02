import { useOutletContext } from "react-router-dom";
import { useUsuarios } from "../hooks/useUsuarios";

export const UsuariosPage = () => {
  const { setUsuario } = useOutletContext();
  const { usuarios, cargando, error } = useUsuarios();

  if (cargando) return <p>Cargandoooo...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {usuarios.map((usuario) => (
        <li key={usuario.id}>
          {usuario.nombre} ({usuario.email})
          <button
            onClick={() => {
              setUsuario(usuario);
            }}
          >
            Usar
          </button>
        </li>
      ))}
    </ul>
  );
};
