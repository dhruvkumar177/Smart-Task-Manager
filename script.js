let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function addTask() {
  let taskInput = document.getElementById("taskInput");
  let dateInput = document.getElementById("dateInput");
  let priorityInput = document.getElementById("priorityInput");

  if (taskInput.value.trim() === "") {
    alert("Please enter a task");
    return;
  }

  let task = {
    id: Date.now(),
    text: taskInput.value,
    date: dateInput.value,
    priority: priorityInput.value,
    completed: false
  };

  tasks.push(task);
  saveTasks();

  taskInput.value = "";
  dateInput.value = "";
  priorityInput.value = "Low";

  displayTasks();
}

function displayTasks() {
  let taskList = document.getElementById("taskList");
  let searchText = document.getElementById("searchInput").value.toLowerCase();

  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    let matchSearch = task.text.toLowerCase().includes(searchText);

    if (currentFilter === "completed") {
      return task.completed && matchSearch;
    }

    if (currentFilter === "pending") {
      return !task.completed && matchSearch;
    }

    return matchSearch;
  });

  filteredTasks.forEach(task => {
    let li = document.createElement("li");

    li.className = `task-item ${task.priority.toLowerCase()}`;

    li.innerHTML = `
      <div class="task-info">
        <h3 class="${task.completed ? 'completed' : ''}">${task.text}</h3>
        <p>Due Date: ${task.date || "No date"}</p>
        <p>Priority: ${task.priority}</p>
      </div>

      <div class="actions">
        <button onclick="toggleComplete(${task.id})">
          ${task.completed ? "Undo" : "Done"}
        </button>
        <button class="delete-btn" onclick="deleteTask(${task.id})">
          Delete
        </button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

function toggleComplete(id) {
  tasks = tasks.map(task => {
    if (task.id === id) {
      task.completed = !task.completed;
    }
    return task;
  });

  saveTasks();
  displayTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);

  saveTasks();
  displayTasks();
}

function setFilter(filter) {
  currentFilter = filter;
  displayTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

displayTasks();