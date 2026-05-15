# Gestor de Tarefas

## Descrição do projeto

O Gestor de Tarefas é uma aplicação web simples para criar, categorizar e gerir tarefas diárias. O projeto usa HTML semântico, CSS responsivo e JavaScript para manter o estado em memória, permitindo adicionar, concluir, editar e remover tarefas.

## Funcionalidades implementadas

- Navegação funcional entre três páginas HTML: `index.html`, `Projetofinal.html` e `sobre.html`.
- Cabeçalho com ícone e links de navegação acessíveis.
- Formulário de criação de tarefas com `label`, campos obrigatórios e `select` de categoria.
- Lista de tarefas gerada dinamicamente via JavaScript a partir de um array de objetos.
- Interação com feedback visual: tarefas são exibidas em cards, estado de concluído é destacado e o formulário pode ser exibido/ocultado.
- Estado em memória usando `localStorage` para manter tarefas entre recargas de página.
- Validação básica de formulário com campos obrigatórios e prevenção do envio padrão quando há erros.
- Layout responsivo usando CSS com regras para mobile e desktop.
- Estrutura HTML semântica com `header`, `nav`, `main`, `section`, `footer`, `fieldset`, `legend` e `label`.

## Instruções de uso

1. Abra `index.html` no navegador.
2. Use a navegação para ir para a página de tarefas (`Projetofinal.html`) ou para a página de sobre (`sobre.html`).
3. Clique no botão `+` para abrir o formulário de nova tarefa.
4. Preencha o título, descrição e categoria, depois clique em `Guardar tarefa`.
5. As tarefas aparecem na lista e podem ser marcadas como concluídas, editadas ou removidas.
6. As tarefas são guardadas localmente no navegador usando `localStorage`.


## Observações

- O projeto já possui três páginas HTML interligadas e navegação funcional.
- O JavaScript está organizado para manipular o DOM, eventos e um array de tarefas.
- A aplicação está preparada para evolução futura com backend, pois os dados já são modelados em objetos e a lógica de gestão de tarefas está separada do HTML.
- Para integração backend futura, basta substituir o `localStorage` por chamadas `fetch` e manter a mesma estrutura de tarefas.
- **Nota:** Exceto as ações dos botões (adicionar, concluir, editar, remover) e a lógica do formulário, o restante do código JavaScript foi desenvolvido com assistência do GitHub Copilot e ChatGPT.
