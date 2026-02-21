let input = document.getElementById("task-input");
let addbtn = document.getElementById("add-btn");
let clearallbtn = document.getElementById("clearall");
let tasklist = document.getElementById("task-list");

let tasks = [];

if (localStorage.getItem("tasks")) {
  tasks = JSON.parse(localStorage.getItem("tasks"));
  tasks.forEach((task) => addTaskToPage(task));
}

addbtn.addEventListener("click", function () {
  if (input.value.trim() !== "") {
    let taskObj = { text: input.value, completed: false };
    tasks.push(taskObj);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    addTaskToPage(taskObj);
    input.value = "";
  }
});

function addTaskToPage(taskObj) {
  let task = document.createElement("div");
  task.className = "task";
  if (taskObj.completed) task.classList.add("completed");

  task.innerHTML = `
    <span>${taskObj.text}</span>
    <button class="complete-btn">Complete</button>
    <button class="deleted">Delete</button>
  `;
  tasklist.appendChild(task);
}

tasklist.addEventListener("click", function (e) {
  let taskDiv = e.target.closest(".task");
  if (!taskDiv) return;

  let taskText = taskDiv.querySelector("span").textContent;
  let task = tasks.find((t) => t.text === taskText);
  if (!task) return;

  if (e.target.closest(".complete-btn")) {
    task.completed = !task.completed;
    taskDiv.classList.toggle("completed", task.completed);
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  if (e.target.closest(".deleted")) {
    taskDiv.remove();
    tasks = tasks.filter((t) => t.text !== taskText);
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }
});

clearallbtn.addEventListener("click", function () {
  tasks = [];
  localStorage.removeItem("tasks");
  tasklist.innerHTML = "";
});
