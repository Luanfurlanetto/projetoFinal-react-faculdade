import { Link } from 'react-router-dom';
import './index.css';

export default function VagaCard({ id, empresa, cargo, salario, modelo, publicada }) {
  // calcula a inicial da empresa dinamicamente
  const iconeEmpresa = empresa ? empresa.charAt(0).toUpperCase() : '?';

  return (
    <article className="vaga-card">
      <div className="vaga-card-esquerda">
        <div className="vaga-card-icone">
          {iconeEmpresa}
        </div>

        <div className="vaga-card-info">
          <span className="vaga-card-empresa">{empresa}</span>
          <h3 className="vaga-card-cargo">{cargo}</h3>

          <div className="vaga-card-tags">
            <span className="tag-salario">{salario}</span>
            <span className="tag-modelo">{modelo}</span>
          </div>
        </div>
      </div>

      <div className="vaga-card-acoes">
        <span className="vaga-card-tempo">{publicada}</span>
        <Link to={`/vaga/${id}`} className="btn-candidatar">
          candidatar-se
        </Link>
      </div>
    </article>
  );
}