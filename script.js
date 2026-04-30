let draggedTask = null;
function addTask() {
    let input = document.getElementById("taskInput");
    let value = input.value;

    if (value === "") return;

    let todoColumn = document.querySelector(".todo");

    let newTask = document.createElement("div");
newTask.classList.add("task");
newTask.innerText = value;


newTask.setAttribute("draggable", true);

newTask.addEventListener("dragstart", function () {
    draggedTask = newTask;
});

    todoColumn.appendChild(newTask);

    input.value = "";
}

function moveTask(task) {
    let currentColumn = task.parentElement;

    if (currentColumn.classList.contains("todo")) {
        document.querySelector(".inprogress").appendChild(task);
    } 
    else if (currentColumn.classList.contains("inprogress")) {
        document.querySelector(".done").appendChild(task);
    } 
    else if (currentColumn.classList.contains("done")) {
        document.querySelector(".ivanareview").appendChild(task);
    }
    else if (currentColumn.classList.contains("ivanareview")) {
        document.querySelector(".ivanatodo").appendChild(task);
    }
    else {
        document.querySelector(".todo").appendChild(task);
    }
}
let columns = document.querySelectorAll(".column");

columns.forEach(column => {

    column.addEventListener("dragover", function (e) {
        e.preventDefault();
        column.classList.add("drag-over");
    });

    column.addEventListener("dragleave", function () {
        column.classList.remove("drag-over");
    });

    column.addEventListener("drop", function () {
        column.appendChild(draggedTask);
        column.classList.remove("drag-over");
    });

});