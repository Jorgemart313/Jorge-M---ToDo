import { useUsuarios } from "../hooks/useUsuarios";

const Usuarios = ({ onElegir }) => {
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
              onElegir(usuario);
            }}
          >
            Usar
          </button>
        </li>
      ))}
    </ul>
  );
};

export default Usuarios;
