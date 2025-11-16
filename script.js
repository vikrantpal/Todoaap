let tasks = [];

/* Load Tasks Immediately */
document.addEventListener("DOMContentLoaded", () => {

    // Load saved tasks on startup
    const storedTasks = JSON.parse(localStorage.getItem("tasks"));

    if (storedTasks) {
        tasks = storedTasks;
        updateTaskList();
        updateStats();
    }

    // Splash screen timer
    setTimeout(() => {
        document.getElementById("front-page").style.display = "none";
        document.querySelector(".container").style.display = "block";
    }, 2000);
});

/* Save data to localStorage */
const saveTask = () => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
};

/* Add Task */
const addTask = () => {
    const input = document.getElementById("taskInput");
    const text = input.value.trim();

    if (!text) return;

    tasks.push({ text: text, completed: false });
    input.value = "";

    updateTaskList();
    updateStats();
    saveTask();
};

/* Toggle Complete */
const toggleTaskComplete = (index) => {
    tasks[index].completed = !tasks[index].completed;
    updateTaskList();
    updateStats();
    saveTask();
};

/* Delete Task */
const deleteTask = (index) => {
    tasks.splice(index, 1);
    updateTaskList();
    updateStats();
    saveTask();
};

/* Edit Task */
const editTask = (index) => {
    document.getElementById("taskInput").value = tasks[index].text;
    tasks.splice(index, 1);
    updateTaskList();
    updateStats();
    saveTask();
};

/* Update Stats */
const updateStats = () => {
    const completed = tasks.filter(t => t.completed).length;
    const total = tasks.length;

    document.getElementById("Numbers").innerText = `${completed}/${total}`;
    document.getElementById("progress").style.width =
        total ? `${(completed / total) * 100}%` : "0%";

    if (total > 0 && completed === total) {
        blastConfetti();
    }
};

/* Update Task List */
const updateTaskList = () => {
    const list = document.getElementById("task_list");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <div class="taskItem">
                <div class="task ${task.completed ? "completed" : ""}">
                    <input type="checkbox" ${task.completed ? "checked" : ""}>
                    <p>${task.text}</p>
                </div>

                <div class="icons">
                    <img src="img/edit.png" onclick="editTask(${index})">
                    <img src="img/delete.jpg" onclick="deleteTask(${index})">
                </div>
            </div>
        `;

        li.querySelector("input").addEventListener("change", () => toggleTaskComplete(index));
        list.appendChild(li);
    });
};

/* Confetti */
const blastConfetti = () => {
    confetti({
        particleCount: 120,
        spread: 360,
        origin: { y: 0.6 }
    });
};

/* Add Button Click */
document.getElementById("Newtask").addEventListener("click", (e) => {
    e.preventDefault();
    addTask();
});
