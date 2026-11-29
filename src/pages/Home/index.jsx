import { useState } from "react"
import ListaVagas from "../../components/ListaVagas"
import { Header } from "../../components/Header"
import Hero from "../../components/Hero"
import { Depoimentos } from "../../components/Depoimentos"
import Filtros from "../../components/Filtros"
import "./index.css"
import { Footer } from "../../components/Footer"


export function Home(){
    const [filtros,setFiltos] = useState({
        tipos:[],
        areas:[],
        localizacoes:[]

    })
    return(
        <div className="home-container">

            <Header/>
            <Hero/>
       
        <main className="home-conteudo-grid">
            <aside className="coluna-filtros">
                <Filtros filtros={filtros} setFiltros={setFiltos} />

            </aside>
            <section className="coluna-vagas">
                <ListaVagas filtros={filtros}/>

            </section>
        </main>
        <Depoimentos/>
        <Footer/>

        </div>


    )
}