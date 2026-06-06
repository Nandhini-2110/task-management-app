let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks(){
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask(){

const title=document.getElementById("title").value;
const description=document.getElementById("description").value;
const priority=document.getElementById("priority").value;

if(title==="") return;

const task={
id:Date.now(),
title,
description,
priority,
status:"todo"
};

tasks.push(task);

saveTasks();

renderTasks();

document.getElementById("title").value="";
document.getElementById("description").value="";
}

function deleteTask(id){

tasks=tasks.filter(task=>task.id!==id);

saveTasks();

renderTasks();
}

function completeTask(id){

tasks=tasks.map(task=>{

if(task.id===id){
task.status="completed";
}

return task;

});

saveTasks();

renderTasks();
}

function renderTasks(){

document.getElementById("todo").innerHTML="<h2>To Do</h2>";
document.getElementById("progress").innerHTML="<h2>In Progress</h2>";
document.getElementById("completed").innerHTML="<h2>Completed</h2>";

let completedCount=0;

tasks.forEach(task=>{

const div=document.createElement("div");

div.className="task";

div.innerHTML=`
<h3>${task.title}</h3>
<p>${task.description}</p>
<p>Priority: ${task.priority}</p>

<button class="complete"
onclick="completeTask(${task.id})">
Complete
</button>

<button class="delete"
onclick="deleteTask(${task.id})">
Delete
</button>
`;

if(task.status==="todo"){

document.getElementById("todo").appendChild(div);

}else if(task.status==="completed"){

completedCount++;

document.getElementById("completed").appendChild(div);

}

});

document.getElementById("totalTasks").textContent=tasks.length;
document.getElementById("completedTasks").textContent=completedCount;
document.getElementById("pendingTasks").textContent=tasks.length-completedCount;
}

renderTasks();