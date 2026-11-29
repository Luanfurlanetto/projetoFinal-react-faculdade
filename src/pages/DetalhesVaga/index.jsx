import { useParams, Link } from "react-router-dom";
import { vagas } from "../../data/vagas";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import "./index.css";

export default function DetalhesVaga() {
  // pega o id da vaga pelos parametros da rota
  const { id } = useParams();

  // localiza a vaga atual correspondente na base de dados
  const vaga = vagas.find((item) => String(item.id) === String(id));

  // funcao chamada ao clicar no botao candidatar-se
  function handleCandidatar() {
    alert("Candidatura feita com sucesso!");
  }

  // caso o id nao seja encontrado na lista de vagas
  if (!vaga) {
    return (
      <div className="pagina-detalhes">
        <Header />
        <main className="container-detalhes-erro">
          <div className="card-erro">
            <h2>Vaga não encontrada</h2>
            <p>
              Vaga com o ID <strong>{id}</strong> não encontrada.
            </p>
            <Link to="/home" className="btn-voltar">
              ← Voltar para a lista de vagas
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  // pega a primeira letra do nome da empresa
  const iconeEmpresa = vaga.empresa.charAt(0).toUpperCase();

  return (
    <div className="pagina-detalhes">
      <Header />
      {/* header padrao do sistema */}

      <main className="container-detalhes">
        {/* navegacao de retorno e atalho para proxima vaga */}
        <div className="barra-navegacao-topo">
          <Link to="/home" className="link-voltar">
            ← Voltar para as vagas
          </Link>
        </div>

        {/* card principal com os detalhes da vaga */}
        <article className="card-detalhes-vaga">
          <header className="cabecalho-detalhes">
            <div className="icone-empresa-destaque">{iconeEmpresa}</div>

            <div className="info-titulos">
              <span className="nome-empresa">{vaga.empresa}</span>
              <h1>{vaga.cargo}</h1>
              <span className="tempo-publicacao">
                Publicada há {vaga.publicada}
              </span>
            </div>
          </header>

          <hr className="divisor" />

          {/* grid com as caracteristicas da vaga */}
          <section className="grid-especificacoes">
            <div className="especificacao-item">
              <span className="rotulo">Salário</span>
              <strong>{vaga.salario}</strong>
            </div>

            <div className="especificacao-item">
              <span className="rotulo">Modelo de contratação</span>
              <strong>{vaga.modelo}</strong>
            </div>

            <div className="especificacao-item">
              <span className="rotulo">Área</span>
              <strong>{vaga.area}</strong>
            </div>

            {vaga.localizacao && (
              <div className="especificacao-item">
                <span className="rotulo">Localização</span>
                <strong>{vaga.localizacao}</strong>
              </div>
            )}
          </section>

          {/* secao descritiva da vaga */}
          <section className="descricao-vaga">
            <h3>Sobre a oportunidade</h3>
            <p>
              {`Estamos em busca de um(a) ${vaga.cargo} para se juntar à equipe da ${vaga.empresa}. Esta é uma oportunidade no formato ${vaga.modelo} atuando na área de ${vaga.area}.`}
            </p>
          </section>

          {/* secao de acao: candidatura com confirmacao */}
          <button
            type="button"
            className="btn-candidatar-detalhes"
            onClick={handleCandidatar}
          >
            Candidatar-se a esta vaga
          </button>
        </article>
      </main>

      {/* footer padrao do sistema */}
      <Footer />
    </div>
  );
}
