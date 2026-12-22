import { useState } from 'react';

const vazio = { nome: '', cpf: '', email: '', telefone: '' };
const campos = [
  { nome: 'nome', rotulo: 'Nome', type: 'text', autoComplete: 'name' },
  { nome: 'cpf', rotulo: 'CPF (11 dígitos)', type: 'text', inputMode: 'numeric' },
  { nome: 'email', rotulo: 'E-mail (opcional)', type: 'email', autoComplete: 'email' },
  { nome: 'telefone', rotulo: 'Telefone (opcional)', type: 'tel', autoComplete: 'tel' },
];

export default function FormProprietario({ onCadastrar }) {
  const [valores, setValores] = useState(vazio);
  const [erro, setErro] = useState(null); // null ou { campo, mensagem }

  function handleSubmit(evento) {
    evento.preventDefault();
    const falha = onCadastrar(valores); // null se deu certo
    setErro(falha);
    if (falha) {
      evento.target.elements[falha.campo].focus();
    } else {
      setValores(vazio);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      {campos.map(({ nome, rotulo, ...atributos }) => {
        const invalido = erro?.campo === nome;
        return (
          <div className="mb-3" key={nome}>
            <label htmlFor={`prop-${nome}`} className="form-label">{rotulo}</label>
            <input
              {...atributos}
              id={`prop-${nome}`}
              name={nome}
              className={invalido ? 'form-control is-invalid' : 'form-control'}
              aria-invalid={invalido}
              aria-describedby={invalido ? `erro-${nome}` : undefined}
              value={valores[nome]}
              onChange={(e) => setValores({ ...valores, [nome]: e.target.value })}
            />
            {invalido && (
              <div id={`erro-${nome}`} className="invalid-feedback">Erro: {erro.mensagem}</div>
            )}
          </div>
        );
      })}
      <button type="submit" className="btn btn-primary">Cadastrar proprietário</button>
    </form>
  );
}
