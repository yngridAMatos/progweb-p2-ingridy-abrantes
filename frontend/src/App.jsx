import { useRef, useState } from 'react';
import Aviso from './components/Aviso.jsx';
import Cabecalho from './components/Cabecalho.jsx';
import FormProprietario from './components/FormProprietario.jsx';
import ListaProprietarios from './components/ListaProprietarios.jsx';
import { proprietariosIniciais } from './data/proprietarios.js';
import { prepararProprietario } from './services/proprietarioRegras.js';

export default function App() {
  const [proprietarios, setProprietarios] = useState(proprietariosIniciais);
  const [aviso, setAviso] = useState(null);
  const tituloLista = useRef(null);

  // Devolve null se cadastrou, ou { campo, mensagem } se houve erro.
  function cadastrar(campos) {
    try {
      const dados = prepararProprietario(campos);
      if (proprietarios.some((p) => p.cpf === dados.cpf)) {
        setAviso(null);
        return { campo: 'cpf', mensagem: 'Já existe um proprietário com este CPF.' };
      }
      const id = Math.max(0, ...proprietarios.map((p) => p.id)) + 1;
      setProprietarios([...proprietarios, { id, ...dados }]);
      setAviso({ tipo: 'sucesso', texto: `proprietário ${dados.nome} cadastrado.` });
      return null;
    } catch (e) {
      setAviso(null);
      return { campo: e.campo, mensagem: e.message };
    }
  }

  function remover(proprietario) {
    if (!confirm(`Remover ${proprietario.nome}?`)) return;
    setProprietarios(proprietarios.filter((p) => p.id !== proprietario.id));
    setAviso({ tipo: 'sucesso', texto: `proprietário ${proprietario.nome} removido.` });
    tituloLista.current.focus(); // o foco não se perde depois de remover
  }

  return (
    <>
      <Cabecalho titulo="Locação de Sítios" subtitulo="Cadastro de proprietários" />
      <main className="container">
        <Aviso aviso={aviso} />
        <div className="row g-4">
          <section className="col-lg-4" aria-labelledby="titulo-form">
            <h2 id="titulo-form" className="h5">Novo proprietário</h2>
            <FormProprietario onCadastrar={cadastrar} />
          </section>
          <section className="col-lg-8" aria-labelledby="titulo-lista">
            <h2 id="titulo-lista" className="h5" ref={tituloLista} tabIndex="-1">
              Proprietários ({proprietarios.length})
            </h2>
            <ListaProprietarios proprietarios={proprietarios} onRemover={remover} />
          </section>
        </div>
      </main>
    </>
  );
}
