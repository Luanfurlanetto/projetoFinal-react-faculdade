import { useParams } from "react-router-dom"
import { vagas } from "../../data/vagas"
import { Header } from "../../components/Header"
import { Footer } from "../../components/Footer"

export function DetalhesVaga(){

    const {id}= useParams()
    const vaga = vagas.find(item => String(item.id ) ===String(id))
    const iconeEmpresa = vaga.empresa.charAt(0)

    return(
        <div>
            <Header/>
            <article>
                <header>
                    <div>{iconeEmpresa}</div>
                    <div>
                        <span>
                            {vaga.empresa}
                        </span>
                        <h1>{vaga.cargo}</h1>
                        <span>publicada há {vaga.publicada}</span>
                    </div>
                </header>
                <hr />
                <section>
                    <div>
                        <span>salario</span>
                        <strong>{vaga.salario}</strong>
                    </div>
                    
                    <div>
                        <span>modelo de contratação</span>
                        <strong>{vaga.modelo}</strong>
                    </div>
                    
                    <div>
                        <span>area</span>
                        <strong>{vaga.area}</strong>
                    </div>
                    
                    <div>
                        <span>localização</span>
                        <strong>{vaga.localizacao}</strong>
                    </div>


                </section>
            </article>
            <Footer/>
        
        
        </div>
    )
}