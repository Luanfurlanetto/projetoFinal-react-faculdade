
import { vagas } from '../../data/vagas';
import VagaCard from '../VagaCard'
import './index.css';

export default function ListaVagas({ filtros }) {
  // logica de filtros: or dentro do mesmo grupo e and entre grupos diferentes
  const vagasFiltradas = vagas.filter((vaga) => {
    const bateTipo =
      filtros.tipos.length === 0 || filtros.tipos.includes(vaga.modelo);

    const bateArea =
      filtros.areas.length === 0 || filtros.areas.includes(vaga.area);

    const bateLocal =
      filtros.localizacoes.length === 0 ||
      filtros.localizacoes.includes(vaga.localizacao);

    return bateTipo && bateArea && bateLocal;
  });

  return (
    <section className="lista-vagas-secao">
      <div className="cabecalho-lista">
        <h2 className="titulo-lista">Últimas vagas</h2>
        <span className="contador-vagas">
          {vagasFiltradas.length} {vagasFiltradas.length === 1 ? 'vaga' : 'vagas'} - atualizado agora
        </span>
      </div>

      {vagasFiltradas.length === 0 ? (
        <div className="empty-state">
          <p>Nenhuma vaga encontrada</p>
        </div>
      ) : (
        <div className="vagas-container">
          {/* listando vagas com map e passando props para componente vagacard */}
          {vagasFiltradas.map((vaga) => (
            <VagaCard
              key={vaga.id}
              id={vaga.id}
              empresa={vaga.empresa}
              cargo={vaga.cargo}
              salario={vaga.salario}
              modelo={vaga.modelo}
              publicada={vaga.publicada}
            />
          ))}
        </div>
      )}
    </section>
  );
}