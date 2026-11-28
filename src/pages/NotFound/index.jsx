import { Link } from "react-router-dom";

export function NotFound(){
    return(
        <div>
            <h1>
                pagina nao encontrada
            </h1>
            <Link to={"/home"}>voltar para pagina principal</Link>

        </div>
    )
}