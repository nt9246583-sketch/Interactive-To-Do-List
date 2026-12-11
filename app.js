
let tasks = [];
let currentFilter = "all";

const form = document.getElementById("form");
const input = document.getElementById("text");
const list = document.getElementById("list");
const count = document.getElementById("count");

const totalTasks = document.getElementById("total-tasks");
const completedTasks = document.getElementById("completed-tasks");
const pendingTasks = document.getElementById("pending-tasks");
const progressBar = document.getElementById("progress-bar");

const filters = document.querySelectorAll(".filter");
const clearButton = document.getElementById("clear-completed");

// Load saved tasks
function loadTasks() {
    try {
        const saved = JSON.parse(localStorage.getItem("tasks"));
        tasks = Array.isArray(saved) ? saved : [];
    } catch (error) {
        tasks = [];
    }
}

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks and statistics
function renderTasks() {

    list.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.done;
        if (currentFilter === "done") return task.done;
        return true;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");
        li.dataset.id = task.id;

        if (task.done) li.classList.add("done");

        const label = document.createElement("span");
        label.textContent = task.text;

        const toggle = document.createElement("button");
        toggle.textContent = task.done ? "Undo" : "Done";
        toggle.dataset.action = "toggle";

        const del = document.createElement("button");
        del.textContent = "Delete";
        del.dataset.action = "delete";

        li.append(label, toggle, del);
        list.append(li);
    });

    // Calculate statistics
    const total = tasks.length;
    const completed = tasks.filter(t => t.done).length;
    const pending = total - completed;

    count.textContent = pending + " tasks left";

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    pendingTasks.textContent = pending;

    const percentage = total === 0
        ? 0
        : (completed / total) * 100;

    progressBar.style.width = percentage + "%";
}

// Add task
form.addEventListener("submit", function(e) {

    e.preventDefault();

    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: taskText,
        done: false
    });

    input.value = "";

    saveTasks();
    renderTasks();
});

// Complete and delete
list.addEventListener("click", function(e) {

    const action = e.target.dataset.action;

    if (!action) return;

    const li = e.target.closest("li");
    if (!li) return;

    const id = Number(li.dataset.id);

    if (action === "delete") {
        tasks = tasks.filter(task => task.id !== id);
    }

    if (action === "toggle") {
        tasks.forEach(task => {
            if (task.id === id) {
                task.done = !task.done;
            }
        });
    }

    saveTasks();
    renderTasks();
});

// Filter buttons
filters.forEach(button => {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filters.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        renderTasks();
    });
});

// Clear completed tasks
clearButton.addEventListener("click", function() {

    tasks = tasks.filter(task => !task.done);

    saveTasks();
    renderTasks();
});

// Start application
loadTasks();
renderTasks();
