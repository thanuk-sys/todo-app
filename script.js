
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask(){

    if(inputBox.value.trim() === ""){
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    // Task Text
    let taskText = document.createElement("span");
    taskText.className = "task-text";
    taskText.innerHTML = inputBox.value;
    let actions = document.createElement("div");
    actions.className = "actions";
    let editBtn = document.createElement("button");
    editBtn.innerHTML = "Update";
    editBtn.className = "edit-btn";

    editBtn.onclick = function(){

        let updatedTask = prompt(
            "Update your task:",
            taskText.innerHTML
        );

        if(updatedTask !== null && updatedTask.trim() !== ""){
            taskText.innerHTML = updatedTask;
            saveData();
        }
    };
    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";
    deleteBtn.className = "delete-btn";

    deleteBtn.onclick = function(){
        li.remove();
        saveData();
    };
    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);
    li.appendChild(taskText);
    li.appendChild(actions);

    listContainer.appendChild(li);

    // Clear Input
    inputBox.value = "";

    saveData();
}

function saveData(){
    localStorage.setItem(
        "todo-data",
        listContainer.innerHTML
    );
}
function showTask(){

    listContainer.innerHTML =
        localStorage.getItem("todo-data");

    attachEvents();
}
function attachEvents(){

    let editButtons =
        document.querySelectorAll(".edit-btn");

    let deleteButtons =
        document.querySelectorAll(".delete-btn");

    editButtons.forEach((button)=>{

        button.onclick = function(){

            let li = button.parentElement.parentElement;

            let taskText =
                li.querySelector(".task-text");

            let updatedTask = prompt(
                "Update your task:",
                taskText.innerHTML
            );

            if(updatedTask !== null &&
               updatedTask.trim() !== ""){

                taskText.innerHTML = updatedTask;

                saveData();
            }
        };
    });

    deleteButtons.forEach((button)=>{

        button.onclick = function(){

            button.parentElement.parentElement.remove();

            saveData();
        };
    });
}
showTask();