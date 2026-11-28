import { useState } from 'react';
import { Link } from 'react-router-dom';
import './index.css';
import { Header } from '../../components/Header';
import { Footer } from '../../components/Footer';

export default function PublicarVaga() {
  // estados para os campos da vaga
  const [empresa, setEmpresa] = useState('');
  const [cargo, setCargo] = useState('');
  const [salario, setSalario] = useState('');
  const [modelo, setModelo] = useState('');
  const [area, setArea] = useState('');
  const [localizacao, setLocalizacao] = useState('');

  // estados de feedback
  const [erro, setErro] = useState('');
  const [sucesso, setSucesso] = useState(false);

  // funcao vazia exigida pelo professor para marcar o envio ao servidor
  function salvar() {
    // fica vazia propositalmente para simular o endpoint da api
  }

  // validacao e envio do formulario
  function handleSubmit(e) {
    e.preventDefault();

    // verifica se algum campo esta vazio
    if (!empresa || !cargo || !salario || !modelo || !area || !localizacao) {
      setErro('Por favor, preencha todos os campos obrigatórios.');
      setSucesso(false);
      return;
    }

    // executa a funcao vazia conforme exigido no edital
    salvar();

    // ativa mensagem de sucesso e limpa erros
    setSucesso(true);
    setErro('');

    // limpa os campos do formulario
    setEmpresa('');
    setCargo('');
    setSalario('');
    setModelo('');
    setArea('');
    setLocalizacao('');
  }

  return (
    <div className="pagina-publicar">
      <Header />

      <main className="container-publicar">
        <div className="barra-voltar">
          <Link to="/home" className="link-voltar">
            ← Voltar para as vagas
          </Link>
        </div>

        <div className="card-publicar">
          <div className="cabecalho-publicar">
            <h2>Publicar Vaga</h2>
            <p>Preencha os dados abaixo para anunciar sua vaga no OpenBoard.</p>
          </div>

          {/* mensagens de alerta */}
          {erro && (
            <div className="alerta alerta-erro">
              ⚠️ {erro}
            </div>
          )}

          {sucesso && (
            <div className="alerta alerta-sucesso">
              ✅ <strong>Vaga publicada com sucesso!</strong>
            </div>
          )}

          <form onSubmit={handleSubmit} className="form-publicar">
            <div className="campo-grupo">
              <label htmlFor="empresa">Empresa</label>
              <input
                id="empresa"
                type="text"
                placeholder="Ex: Tech Solutions"
                value={empresa}
                onChange={(e) => {
                  setEmpresa(e.target.value);
                  setErro('');
                }}
              />
            </div>

            <div className="campo-grupo">
              <label htmlFor="cargo">Cargo</label>
              <input
                id="cargo"
                type="text"
                placeholder="Ex: Desenvolvedor Front-end"
                value={cargo}
                onChange={(e) => {
                  setCargo(e.target.value);
                  setErro('');
                }}
              />
            </div>

            <div className="linha-campos">
              <div className="campo-grupo">
                <label htmlFor="salario">Salário</label>
                <input
                  id="salario"
                  type="text"
                  placeholder="Ex: R$ 5.000,00"
                  value={salario}
                  onChange={(e) => {
                    setSalario(e.target.value);
                    setErro('');
                  }}
                />
              </div>

              <div className="campo-grupo">
                <label htmlFor="modelo">Modelo</label>
                <select
                  id="modelo"
                  value={modelo}
                  onChange={(e) => {
                    setModelo(e.target.value);
                    setErro('');
                  }}
                >
                  <option value="">Selecione...</option>
                  <option value="Estagio">Estágio</option>
                  <option value="Efetivo">Efetivo</option>
                  <option value="Meio período">Meio período</option>
                </select>
              </div>
            </div>

            <div className="linha-campos">
              <div className="campo-grupo">
                <label htmlFor="area">Área</label>
                <select
                  id="area"
                  value={area}
                  onChange={(e) => {
                    setArea(e.target.value);
                    setErro('');
                  }}
                >
                  <option value="">Selecione...</option>
                  <option value="Engenharia">Engenharia</option>
                  <option value="Design">Design</option>
                  <option value="Gestão">Gestão</option>
                </select>
              </div>

              <div className="campo-grupo">
                <label htmlFor="localizacao">Localização</label>
                <select
                  id="localizacao"
                  value={localizacao}
                  onChange={(e) => {
                    setLocalizacao(e.target.value);
                    setErro('');
                  }}
                >
                  <option value="">Selecione...</option>
                  <option value="São Paulo">São Paulo</option>
                  <option value="Santa Catarina">Santa Catarina</option>
                  <option value="Rio Grande do Sul">Rio Grande do Sul</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-salvar">
              Salvar Vaga
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}