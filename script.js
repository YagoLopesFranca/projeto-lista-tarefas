const inputTask = document.querySelector("#input-task");
const btnAdd = document.querySelector("#btn-add");
const list = document.querySelector("#list-tasks");
const btnDay = document.querySelector("#tasks-day");
const btnStudy = document.querySelector("#tasks-study");

let currentTab = "day"; // aba padrão

function showPhrase() {
  const phrase =
    biblicalPhrases[Math.floor(Math.random() * biblicalPhrases.length)];
  document.querySelector("#phrase-biblical").textContent = phrase;
}
showPhrase();

// ----------------------
//   Horas e Datas
// ----------------------
function atualizarDataHora() {
  const agora = new Date();

  const dataFormatada = agora.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const horaFormatada = agora.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });

  document.getElementById(
    "date"
  ).textContent = `${dataFormatada} ${horaFormatada}`;
}

atualizarDataHora();
setInterval(atualizarDataHora, 1000);

// ----------------------
//   ABA SELECIONADA
// ----------------------
function handleTabClick(event) {
  btnDay.classList.remove("active-tab");
  btnStudy.classList.remove("active-tab");

  event.target.classList.add("active-tab");

  if (event.target === btnDay) {
    currentTab = "day";
  } else {
    currentTab = "study";
  }

  filterTask(); // Filtra ao trocar de aba
}

btnDay.addEventListener("click", handleTabClick);
btnStudy.addEventListener("click", handleTabClick);

// ----------------------
//   ADICIONAR TAREFA
// ----------------------
function handleAddTask() {
  let task = inputTask.value.trim();

  if (!task) return;

  const li = document.createElement("li");
  li.classList.add("li-task");

  // Define a categoria da tarafa dinamicamente
  li.dataset.type = currentTab;
  li.textContent = task;

  const btnRemove = document.createElement("button");
  btnRemove.textContent = "🗑";
  btnRemove.classList.add("btn-trash");
  btnRemove.classList.add("btn-task");

  btnRemove.addEventListener("click", () => {
    li.remove();
  });

  const btnCompleted = document.createElement("button");
  btnCompleted.textContent = "✔";

  btnCompleted.classList.add("btn-completed");

  btnCompleted.addEventListener("click", () => {
    li.classList.toggle("concluido");
  });

  li.appendChild(btnCompleted);
  li.appendChild(btnRemove);
  list.appendChild(li);

  inputTask.value = "";

  filterTask(); // Garante que só apareça tarefas da aba atual
}

btnAdd.addEventListener("click", handleAddTask);

// ------------------------
//   FILTRAR TAREFAS
// ------------------------
function filterTask() {
  const allTasks = document.querySelectorAll(".li-task");

  allTasks.forEach((task) => {
    if (task.dataset.type === currentTab) {
      task.style.display = "flex";
    } else {
      task.style.display = "none";
    }
  });
}
