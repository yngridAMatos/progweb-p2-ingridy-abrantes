// Regras do front, sem React. O erro leva o nome do campo para a tela marcá-lo.
function erroNoCampo(campo, mensagem) {
  return Object.assign(new Error(mensagem), { campo });
}

export function prepararProprietario({ nome, cpf, email, telefone }) {
  const dados = {
    nome: nome.trim(),
    cpf: cpf.replace(/\D/g, ''),
    email: email.trim() || null,
    telefone: telefone.trim() || null,
  };
  if (!dados.nome) throw erroNoCampo('nome', 'Informe o nome.');
  if (dados.cpf.length !== 11) throw erroNoCampo('cpf', 'O CPF precisa ter 11 dígitos.');
  return dados;
}
