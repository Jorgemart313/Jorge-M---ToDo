const FILTROS = [
  { texto: "Todas", hecha: undefined },
  { texto: "Pendientes", hecha: false },
  { texto: "Hechas", hecha: true },
];

export const Filtros = ({ hecha, onFiltrar }) => {
  return (
    <div className="filtros">
      {FILTROS.map((filtro) => (
        <button
          key={filtro.texto}
          className={filtro.hecha === hecha ? "activo" : ""}
          onClick={() => onFiltrar(filtro.hecha)}
        >
          {filtro.texto}
        </button>
      ))}
    </div>
  );
};
