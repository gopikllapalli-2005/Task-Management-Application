// Get HTML Elements

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskContainer = document.getElementById("taskContainer");

const searchInput = document.getElementById("searchInput");
const filterTasks = document.getElementById("filterTasks");


// Load Tasks from LocalStorage

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// Save Tasks to LocalStorage

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


// Add Task Function

function addTask() {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        name: taskText,
        status: "pending"
    };

    tasks.push(newTask);

    saveTasks();

    renderTasks();

    taskInput.value = "";

    taskInput.focus();

}


// Display Tasks

function renderTasks() {

    taskContainer.innerHTML = "";

    const searchText = searchInput.value.toLowerCase().trim();

    const selectedFilter = filterTasks.value;

    const filteredTasks = tasks.filter(function(task) {

        const matchesSearch =
            task.name.toLowerCase().includes(searchText);

        const matchesFilter =
            selectedFilter === "all" ||
            selectedFilter === task.status;

        return matchesSearch && matchesFilter;

    });


    // Show Empty Message

    if (filteredTasks.length === 0) {

        const message = document.createElement("p");

        message.className = "empty-message";

        if (tasks.length === 0) {
            message.textContent =
                "No tasks available. Add your first task!";
        } else {
            message.textContent =
                "No matching tasks found!";
        }

        taskContainer.appendChild(message);

    }


    // Display Each Task

    filteredTasks.forEach(function(task) {

        const taskItem = document.createElement("div");

        taskItem.className = "task-item";


        // Task Name

        const taskName = document.createElement("span");

        taskName.className = "task-name";

        taskName.textContent = task.name;


        // Task Status

        const taskStatus = document.createElement("span");

        taskStatus.className = "task-status";

        taskStatus.textContent =
            task.status === "completed" ? "Completed" : "Pending";


        // Complete Button

        const completeBtn = document.createElement("button");

        completeBtn.className = "complete-btn";

        completeBtn.textContent =
            task.status === "completed"
            ? "Mark Pending"
            : "Mark Complete";


        completeBtn.addEventListener("click", function() {

            task.status =
                task.status === "pending" ? "completed" : "pending";

            saveTasks();

            renderTasks();

        });


        // Edit Button

        const editBtn = document.createElement("button");

        editBtn.className = "edit-btn";

        editBtn.textContent = "Edit";


        editBtn.addEventListener("click", function() {

            const newTask = prompt(
                "Enter updated task:",
                task.name
            );

            if (newTask === null) {
                return;
            }

            if (newTask.trim() === "") {
                alert("Task cannot be empty!");
                return;
            }

            task.name = newTask.trim();

            saveTasks();

            renderTasks();

        });


        // Delete Button

        const deleteBtn = document.createElement("button");

        deleteBtn.className = "delete-btn";

        deleteBtn.textContent = "Delete";


        deleteBtn.addEventListener("click", function() {

            const confirmDelete = confirm(
                "Are you sure you want to delete this task?"
            );

            if (confirmDelete) {

                tasks = tasks.filter(function(item) {
                    return item.id !== task.id;
                });

                saveTasks();

                renderTasks();

            }

        });


        // Add Elements

        taskItem.appendChild(taskName);

        taskItem.appendChild(taskStatus);

        taskItem.appendChild(completeBtn);

        taskItem.appendChild(editBtn);

        taskItem.appendChild(deleteBtn);

        taskContainer.appendChild(taskItem);

    });


    updateTaskCounts();

}


// Update Task Statistics

function updateTaskCounts() {

    const totalCount = tasks.length;

    const completedCount = tasks.filter(function(task) {
        return task.status === "completed";
    }).length;

    const pendingCount = totalCount - completedCount;

    document.getElementById("totalTasks").textContent =
        totalCount;

    document.getElementById("pendingTasks").textContent =
        pendingCount;

    document.getElementById("completedTasks").textContent =
        completedCount;

}


// Add Button Event

addTaskBtn.addEventListener("click", addTask);


// Enter Key Event

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});


// Search Event

searchInput.addEventListener("input", renderTasks);


// Filter Event

filterTasks.addEventListener("change", renderTasks);


// Display Saved Tasks When Page Opens

renderTasks();