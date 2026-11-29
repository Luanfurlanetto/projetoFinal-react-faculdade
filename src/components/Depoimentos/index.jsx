import "./index.css"
// lista de depoimentos
const depoimentos = [
  {
    id: 1,
    texto: "Encontrei minha vaga atual scrollando num sábado à noite. O processo foi super rápido e a aplicação em dois cliques economizou muito tempo.",
    autor: "Lucas Vergara",
    cargo: "Software Engineer - SATC"
  },
  {
    id: 2,
    texto: "Consegui meu primeiro estágio como UI Designer por aqui. A plataforma vai direto ao ponto, sem aqueles formulários repetitivos de outras redes.",
    autor: "Mariana Silveira",
    cargo: "Product Designer - InovaTech"
  },
  {
    id: 3,
    texto: "Publicamos duas vagas de Back-end e fechamos as contratações em menos de uma semana. O nível dos candidatos que chegam do OpenBoard é excelente.",
    autor: "Rafael Duarte",
    cargo: "Tech Recruiter - Stark Inc."
  }
];

export function Depoimentos(){
    return(
      <section className="depoimentos">
        <h2 className="depoimentos-titulo"> quem ja usa o OpenBoard </h2>
        <p className="depoimento-subtitulo">Depoimentos de recrutadores e candidatos que ja fecharam vaga por aqui.</p>
        <div className="depoimentos-grid">
          {/* listando depoimentos com map */}
            {depoimentos.map(depoimento=> (
              <div className="depoimento-card" key={depoimento.id}>
                    <p className="depoimento-texto">{depoimento.texto}</p>
                    <strong className="depoimento-autor">{depoimento.autor}</strong>
                    <span className="depoimento-cargo">{depoimento.cargo}</span>
                </div>
            ))}

        </div>
            </section>
    )
}