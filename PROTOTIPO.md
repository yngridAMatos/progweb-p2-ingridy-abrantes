# Protótipo — Projeto 2

Autor: Ingridy Abrantes de Matos

## O produto
Um sistema para locação de sítios e imóveis de lazer que permite cadastrar proprietários, imóveis, clientes e reservas.

## Telas do fluxo principal
1. Lista de proprietários
2. Novo proprietário (formulário)
3. Lista com o novo proprietário e o aviso de sucesso

## Os três problemas do Projeto 1 que este projeto resolve
| # | Problema (do REL_HEURISTICA.md) | Heurística | Gravidade | Como resolvo |
|---|---|---|---|---|
| 1 | A edição de proprietário falha | 9 | 4 | Planejado: ao incluir a edição, corrigir `clientes[i]` para `proprietarios[i]` no model do backend |
| 2 | Erro fora da vista e sem indicação do campo | 1 | 3 | Mensagem junto do campo, `aria-invalid` e foco no campo |
| 3 | Botões iguais no leitor de tela | 6 | 2 | `aria-label="Remover <nome>"` |

## Wireframe e componentes
![Wireframe no papel](docs/s7/wireframe.jpg)

- Componentes: Cabecalho, Aviso, FormProprietario, ListaProprietarios, ItemProprietario
- Estado e onde ele mora: proprietarios e aviso no App; valores dos campos e erro no FormProprietario

## Link do Figma
[(em casa: cole aqui o link de compartilhamento)](https://www.figma.com/design/Jprq4AwOwyPweZHg2ZqaCC/Projeto-2---Ingridy-Abrantes?node-id=0-1&t=6NZo3sVrUruUfmsi-1)

## Teste com uma pessoa
Quem testou: Rozieudo - namorado
1. Travou em: preencher. No protótipo as informações são adicionadas automaticamente.
