// JavaScript para o Gestor de Tarefas

let tasks = [];

function loadTasks() {
  const stored = localStorage.getItem("tasks");
  if (stored) {
    tasks = JSON.parse(stored);
  } else {
    tasks = [];
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  const listaTarefas = document.querySelector("#lista-tarefas").parentElement;
  const articles = listaTarefas.querySelectorAll("article");
  articles.forEach((article) => article.remove());

  tasks.forEach((task, index) => {
    const article = document.createElement("article");
    if (task.estado === "concluida") {
      article.classList.add("concluida");
    }
    article.innerHTML = `
            <h4>${task.titulo}</h4>
            <p>${task.descricao}</p>
            <p><strong>Categoria:</strong> ${task.categoria}</p>
            <p><strong>Estado:</strong> ${task.estado === "concluida" ? "Concluída" : "Pendente"}</p>
            <div>
                <button type="button" class="concluir" data-index="${index}">Concluir</button>
                <button type="button" class="editar" data-index="${index}">Editar</button>
                <button type="button" class="remover" data-index="${index}">Remover</button>
            </div>
        `;
    listaTarefas.appendChild(article);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  loadTasks();
  renderTasks();
  // Botão adicionar tarefa
  const btnAdicionar = document.getElementById("btnAdicionar");
  const formTarefa = document.getElementById("formTarefa");

  if (btnAdicionar && formTarefa) {
    btnAdicionar.addEventListener("click", function () {
      formTarefa.classList.toggle("hidden");
    });
  }

  // Botões nas tarefas
  const listaTarefas = document.getElementById("lista-tarefas").parentElement; // section

  listaTarefas.addEventListener("click", function (e) {
    const button = e.target;
    if (
      !button.classList.contains("concluir") &&
      !button.classList.contains("editar") &&
      !button.classList.contains("remover")
    )
      return;

    const index = parseInt(button.dataset.index);
    const article = button.closest("article");

    if (button.classList.contains("concluir")) {
      tasks[index].estado = "concluida";
      saveTasks();
      renderTasks();
    } else if (button.classList.contains("editar")) {
      editarTarefa(index, article);
    } else if (button.classList.contains("remover")) {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    }
  });

  function editarTarefa(index, article) {
    const button = article.querySelector(".editar");
    const h4 = article.querySelector("h4");
    const pDesc = article.querySelector("p:not([class])"); // description
    const catP = Array.from(article.querySelectorAll("p")).find((p) =>
      p.textContent.includes("Categoria:"),
    );

    if (!article.classList.contains("editing")) {
      article.classList.add("editing");
      button.textContent = "Guardar";

      // Título
      const titleInput = document.createElement("input");
      titleInput.value = h4.textContent;
      titleInput.style.width = "100%";
      h4.replaceWith(titleInput);

      // Descrição
      const descTextarea = document.createElement("textarea");
      descTextarea.value = pDesc.textContent.trim();
      descTextarea.rows = 3;
      descTextarea.style.width = "100%";
      pDesc.replaceWith(descTextarea);

      // Categoria
      const catText = catP.textContent.replace("Categoria: ", "").trim();
      const catSelect = document.createElement("select");
      ["Estudo", "Trabalho", "Pessoal"].forEach((cat) => {
        const option = document.createElement("option");
        option.value = cat;
        option.textContent = cat;
        if (cat === catText) option.selected = true;
        catSelect.appendChild(option);
      });
      catP.innerHTML = "<strong>Categoria:</strong> ";
      catP.appendChild(catSelect);
    } else {
      // Save
      const titleInput = article.querySelector("input");
      const descTextarea = article.querySelector("textarea");
      const catSelect = article.querySelector("select");

      tasks[index].titulo = titleInput.value;
      tasks[index].descricao = descTextarea.value;
      tasks[index].categoria = catSelect.value;

      saveTasks();
      renderTasks();
    }
  }

  // Form submit, para adicionar nova tarefa e editar tarefa existente
  const form = document.getElementById("formTarefa");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      // Add new task
      const titulo = document.getElementById("titulo").value;
      const descricao = document.getElementById("descricao").value;
      const categoria = document.getElementById("categoria").value;
      const estado = "pendente";

      tasks.push({ titulo, descricao, categoria, estado });
      saveTasks();
      renderTasks();

      // Reset form
      form.reset();
      form.classList.add("hidden");
    });
  }
});
