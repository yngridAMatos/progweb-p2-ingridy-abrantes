import ItemProprietario from './ItemProprietario.jsx';

export default function ListaProprietarios({ proprietarios, onRemover }) {
  if (proprietarios.length === 0) {
    return <p className="mb-0">Nenhum proprietário ainda. Cadastre o primeiro no formulário.</p>;
  }
  return (
    <div className="table-responsive">
      <table className="table align-middle mb-0">
        <thead>
          <tr>
            <th scope="col">Nome</th>
            <th scope="col">CPF</th>
            <th scope="col">E-mail</th>
            <th scope="col">Telefone</th>
            <th scope="col"><span className="visually-hidden">Ações</span></th>
          </tr>
        </thead>
        <tbody>
          {proprietarios.map((p) => (
            <ItemProprietario key={p.id} proprietario={p} onRemover={onRemover} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
