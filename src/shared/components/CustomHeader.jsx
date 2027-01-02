export const CustomHeader = ({ title, usuario }) => {
  return (
    <>
      <h1>{title}</h1>
      <p className="TarjetaUsuario">Hola! {usuario?.nombre}</p>
    </>
  );
};
