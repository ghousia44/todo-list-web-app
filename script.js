// Load tasks when page opens
document.addEventListener("DOMContentLoaded", loadTasks);

function addTask(){

let taskInput = document.getElementById("taskInput");
let task = taskInput.value;

if(task === ""){
alert("Please enter a task");
return;
}

createTaskElement(task);

saveTask(task);

taskInput.value = "";

}

function createTaskElement(task){

let li = document.createElement("li");

let span = document.createElement("span");
span.textContent = task;

span.onclick = function(){
span.classList.toggle("completed");
};

let deleteBtn = document.createElement("button");
deleteBtn.textContent = "Delete";

deleteBtn.onclick = function(){
li.remove();
removeTask(task);
};

li.appendChild(span);
li.appendChild(deleteBtn);

document.getElementById("taskList").appendChild(li);

}

function saveTask(task){

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks.push(task);

localStorage.setItem("tasks", JSON.stringify(tasks));

}

function loadTasks(){

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks.forEach(function(task){
createTaskElement(task);
});

}

function removeTask(task){

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks = tasks.filter(function(t){
return t !== task;
});

localStorage.setItem("tasks", JSON.stringify(tasks));

}