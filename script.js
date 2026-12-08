let taskForm = document.getElementById("task-form");

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let taskTitle = document.getElementById("task-title").value;

    let taskList = document.getElementById("task-list");

    let li = document.createElement("li");

    li.textContent = taskTitle;

    taskList.appendChild(li);

    taskForm.reset();

});