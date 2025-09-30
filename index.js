let inputBox = document.getElementById("input-box");
let listContainer = document.getElementById("list");
let addBtn = document.getElementById("add-btn");

addBtn.addEventListener("click", addTask);
inputBox.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

function addTask() {
    let task = inputBox.value.trim();
    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");
    let span = document.createElement("span");
    span.textContent = task;
    li.appendChild(span);

    let doneBtn = document.createElement("button");
    doneBtn.textContent = "Done";
    doneBtn.onclick = function() {
        li.classList.toggle("checked");
    };
    li.appendChild(doneBtn);

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = function() {
        let newTask = prompt("Edit your task:", span.textContent);
        if (newTask) {
            span.textContent = newTask;
        }
    };
    li.appendChild(editBtn);

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = function() {
        li.remove();
    };
    li.appendChild(deleteBtn);

    listContainer.appendChild(li);
    inputBox.value = "";
}
