import { Link } from "react-router-dom";
import "./index.css"

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-copyright">OpenBoard 2026 todos os direitos reservados</div>

      <nav className="footer-links">
        <Link to={'/home'} className="footer-link">home</Link>
        <Link to={'/publicar'} className="footer-link">publicar vaga</Link>
      </nav>
    </footer>
  );
}
