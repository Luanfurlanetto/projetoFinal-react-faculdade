import { Link } from 'react-router-dom';
import './index.css';

export default function Hero() {
  return (
    <section className="hero">
      <h1 className="hero-titulo">As melhores vagas em startups de tecnologia</h1>
      <p className="hero-subtitulo">
        Encontre oportunidades reais em empresas curadas. Sem cadastro, sem barreiras
      </p>
      <Link to="/publicar" className="btn-hero-publicar">
        Publicar Vaga 
      </Link>
    </section>
  );
}