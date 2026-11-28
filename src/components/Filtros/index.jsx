import './index.css';

export default function Filtros({ filtros, setFiltros }) {
  // desmarca todos os checkboxes selecionados
  function handleLimparFiltros() {
    setFiltros({
      tipos: [],
      areas: [],
      localizacoes: []
    });
  }

  // alterna a selecao de uma opcao na respectiva categoria
  function handleToggle(categoria, valor) {
    setFiltros((prev) => {
      const listaAtual = prev[categoria];
      const jaExiste = listaAtual.includes(valor);
      const novaLista = jaExiste
        ? listaAtual.filter((item) => item !== valor)
        : [...listaAtual, valor];

      return {
        ...prev,
        [categoria]: novaLista
      };
    });
  }

  return (
    <div className="painel-filtros">
      <div className="filtros-cabecalho">
        <h3 className="filtros-titulo">Filtros</h3>
        <button
          type="button"
          onClick={handleLimparFiltros}
          className="btn-limpar"
        >
          limpar
        </button>
      </div>

      {/* grupo: tipo de vaga */}
      <div className="filtro-grupo">
        <h4 className="filtro-grupo-titulo">Tipo de vaga</h4>
        <label className="filtro-item">
          <input
            type="checkbox"
            checked={filtros.tipos.includes('Efetivo')}
            onChange={() => handleToggle('tipos', 'Efetivo')}
          />
          Efetivo
        </label>
        <label className="filtro-item">
          <input
            type="checkbox"
            checked={filtros.tipos.includes('Estagio')}
            onChange={() => handleToggle('tipos', 'Estagio')}
          />
          Estágio
        </label>
        <label className="filtro-item">
          <input
            type="checkbox"
            checked={filtros.tipos.includes('Meio período')}
            onChange={() => handleToggle('tipos', 'Meio período')}
          />
          Meio período
        </label>
      </div>

      {/* grupo: área */}
      <div className="filtro-grupo">
        <h4 className="filtro-grupo-titulo">Área</h4>
        <label className="filtro-item">
          <input
            type="checkbox"
            checked={filtros.areas.includes('Engenharia')}
            onChange={() => handleToggle('areas', 'Engenharia')}
          />
          Engenharia
        </label>
        <label className="filtro-item">
          <input
            type="checkbox"
            checked={filtros.areas.includes('Design')}
            onChange={() => handleToggle('areas', 'Design')}
          />
          Design
        </label>
        <label className="filtro-item">
          <input
            type="checkbox"
            checked={filtros.areas.includes('Gestão')}
            onChange={() => handleToggle('areas', 'Gestão')}
          />
          Gestão
        </label>
      </div>

      {/* grupo: localização */}
      <div className="filtro-grupo">
        <h4 className="filtro-grupo-titulo">Localização</h4>
        <label className="filtro-item">
          <input
            type="checkbox"
            checked={filtros.localizacoes.includes('São Paulo')}
            onChange={() => handleToggle('localizacoes', 'São Paulo')}
          />
          São Paulo
        </label>
        <label className="filtro-item">
          <input
            type="checkbox"
            checked={filtros.localizacoes.includes('Santa Catarina')}
            onChange={() => handleToggle('localizacoes', 'Santa Catarina')}
          />
          Santa Catarina
        </label>
        <label className="filtro-item">
          <input
            type="checkbox"
            checked={filtros.localizacoes.includes('Rio Grande do Sul')}
            onChange={() => handleToggle('localizacoes', 'Rio Grande do Sul')}
          />
          Rio Grande do Sul
        </label>
      </div>
    </div>
  );
}