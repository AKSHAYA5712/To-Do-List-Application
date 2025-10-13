// Select elements
const taskInput = document.getElementById("task-input");
const addTaskBtn = document.getElementById("add-task-btn");
const taskList = document.getElementById("task-list");

// Load tasks from localStorage
document.addEventListener("DOMContentLoaded", loadTasks);

// Add new task
addTaskBtn.addEventListener("click", () => {
  const taskText = taskInput.value.trim();
  if (taskText !== "") {
    addTask(taskText);
    saveTask(taskText);
    taskInput.value = "";
  }
});

// Add task to DOM
function addTask(taskText, isCompleted = false) {
  const li = document.createElement("li");
  li.className = "task-item";
  if (isCompleted) li.classList.add("completed");

  li.innerHTML = `
    <span>${taskText}</span>
    <div class="task-actions">
      <button class="complete-btn">✔️</button>
      <button class="delete-btn">🗑️</button>
    </div>
  `;

  taskList.appendChild(li);
}

// Handle task actions
taskList.addEventListener("click", (e) => {
  const item = e.target.closest(".task-item");

  if (e.target.classList.contains("delete-btn")) {
    removeTask(item);
  }

  if (e.target.classList.contains("complete-btn")) {
    item.classList.toggle("completed");
    updateTasks();
  }
});

// Save task to localStorage
function saveTask(taskText) {
  const tasks = getTasks();
  tasks.push({ text: taskText, completed: false });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Remove task
function removeTask(taskItem) {
  taskItem.remove();
  updateTasks();
}

// Load tasks from localStorage
function loadTasks() {
  const tasks = getTasks();
  tasks.forEach((task) => addTask(task.text, task.completed));
}

// Update tasks in localStorage
function updateTasks() {
  const updatedTasks = [];
  document.querySelectorAll(".task-item").forEach((item) => {
    const text = item.querySelector("span").innerText;
    const completed = item.classList.contains("completed");
    updatedTasks.push({ text, completed });
  });
  localStorage.setItem("tasks", JSON.stringify(updatedTasks));
}

// Get tasks from localStorage
function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}
