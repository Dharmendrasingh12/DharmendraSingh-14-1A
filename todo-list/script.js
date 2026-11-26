
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const taskCount = document.getElementById("task-count");

let tasks = [];

todoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const taskText = todoInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    todoInput.value = "";

    renderTasks();
});

function renderTasks() {
    todoList.innerHTML = "";

    tasks.forEach(function (task, index) {
        const li = document.createElement("li");
        li.className = "todo-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        // Checkbox
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", function () {
            tasks[index].completed = checkbox.checked;
            renderTasks();
        });

        // Task text
        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        // Buttons container
        const actions = document.createElement("div");
        actions.className = "actions";

        // Move Up button
        const upButton = document.createElement("button");
        upButton.className = "up-btn";
        upButton.textContent = "↑";
        upButton.title = "Move Up";
        upButton.disabled = index === 0;

        upButton.addEventListener("click", function () {
            if (index > 0) {
                const temp = tasks[index - 1];
                tasks[index - 1] = tasks[index];
                tasks[index] = temp;

                renderTasks();
            }
        });

        // Move Down button
        const downButton = document.createElement("button");
        downButton.className = "down-btn";
        downButton.textContent = "↓";
        downButton.title = "Move Down";
        downButton.disabled = index === tasks.length - 1;

        downButton.addEventListener("click", function () {
            if (index < tasks.length - 1) {
                const temp = tasks[index + 1];
                tasks[index + 1] = tasks[index];
                tasks[index] = temp;

                renderTasks();
            }
        });

        // Delete button
        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "✕";
        deleteButton.title = "Delete Task";

        deleteButton.addEventListener("click", function () {
            tasks.splice(index, 1);
            renderTasks();
        });

        actions.appendChild(upButton);
        actions.appendChild(downButton);
        actions.appendChild(deleteButton);

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(actions);

        todoList.appendChild(li);
    });

    // Update remaining tasks count
    const remainingTasks = tasks.filter(function (task) {
        return !task.completed;
    }).length;

    taskCount.textContent =
        remainingTasks + " task(s) remaining";
}
