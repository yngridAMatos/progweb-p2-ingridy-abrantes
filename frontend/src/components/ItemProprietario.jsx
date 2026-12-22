function formatarCpf(cpf) {
  return cpf.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4');
}

export default function ItemProprietario({ proprietario, onRemover }) {
  const { nome, cpf, email, telefone } = proprietario;
  return (
    <tr>
      <td>{nome}</td>
      <td className="text-nowrap">{formatarCpf(cpf)}</td>
      <td>{email ?? '—'}</td>
      <td className="text-nowrap">{telefone ?? '—'}</td>
      <td className="text-end">
        {/* aria-label com o nome: o leitor de tela sabe de quem é o botão */}
        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          aria-label={`Remover ${nome}`}
          onClick={() => onRemover(proprietario)}
        >
          Remover
        </button>
      </td>
    </tr>
  );
}
