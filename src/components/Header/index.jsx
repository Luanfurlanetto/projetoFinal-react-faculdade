import { Link } from "react-router-dom";
import "./index.css"

export function Header(){
    <header className="header">
        <div className="header-logo">
            <Link><h2>OpenBoard</h2></Link>
        </div>
        <nav className="header-nav">
            <Link to={"/home"}>home</Link>
            <Link to={"/publicar"}>publicar vaga</Link>
        </nav>
    </header>
}