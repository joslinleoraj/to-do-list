let tasks = [];

window.onload = function()
{
    let saved = localStorage.getItem("tasks");

    if(saved)
    {
        tasks = JSON.parse(saved);
    }

    displayTasks();
};

function saveTasks()
{
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask()
{
    let input = document.getElementById("taskInput");

    let text = input.value.trim();

    if(text == "")
    {
        alert("Enter a task!");
        return;
    }

    tasks.push({
        text:text,
        completed:false
    });

    input.value="";

    saveTasks();

    displayTasks();
}

document.getElementById("taskInput").addEventListener("keypress",function(event){

    if(event.key==="Enter")
    {
        addTask();
    }

});

function displayTasks()
{
    let list=document.getElementById("taskList");

    list.innerHTML="";

    tasks.forEach(function(task,index){

        let li=document.createElement("li");

        let span=document.createElement("span");

        span.innerText=task.text;

        span.className="task-text";

        if(task.completed)
        {
            span.classList.add("completed");
        }

        span.onclick=function(){

            task.completed=!task.completed;

            saveTasks();

            displayTasks();

        };

        let action=document.createElement("div");

        action.className="actions";

        let edit=document.createElement("button");

        edit.innerText="Edit";

        edit.onclick=function(){

            let newTask=prompt("Edit Task",task.text);

            if(newTask!=null && newTask.trim()!="")
            {
                task.text=newTask;

                saveTasks();

                displayTasks();
            }

        };

        let del=document.createElement("button");

        del.innerText="Delete";

        del.onclick=function(){

            tasks.splice(index,1);

            saveTasks();

            displayTasks();

        };

        action.appendChild(edit);

        action.appendChild(del);

        li.appendChild(span);

        li.appendChild(action);

        list.appendChild(li);

    });

    updateCounter();
}

function updateCounter()
{
    let remaining=0;

    for(let i=0;i<tasks.length;i++)
    {
        if(!tasks[i].completed)
        {
            remaining++;
        }
    }

    document.getElementById("counter").innerText=
    remaining+" Tasks Remaining";
}