/*==========================================
        VARIABLES
==========================================*/

const taskInput = document.getElementById("taskInput");
const category = document.getElementById("category");
const priority = document.getElementById("priority");
const dueDate = document.getElementById("dueDate");
const addTaskBtn = document.getElementById("addTask");

const taskList = document.getElementById("taskList");

const search = document.getElementById("search");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/*==========================================
        SAVE LOCAL STORAGE
==========================================*/

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}

/*==========================================
        SHOW TOAST
==========================================*/

function showToast(message){

    let toast=document.createElement("div");

    toast.className="toast";

    toast.innerHTML=message;

    document.body.appendChild(toast);

    setTimeout(()=>{

        toast.classList.add("show");

    },100);

    setTimeout(()=>{

        toast.remove();

    },3000);

}

/*==========================================
        UPDATE STATS
==========================================*/

function updateStats(){

    totalTasks.innerText=tasks.length;

    completedTasks.innerText=

    tasks.filter(task=>task.completed).length;

    pendingTasks.innerText=

    tasks.filter(task=>!task.completed).length;

}

/*==========================================
        DISPLAY TASKS
==========================================*/

function displayTasks(){

    taskList.innerHTML="";

    if(tasks.length===0){

        taskList.innerHTML=`

        <div class="empty">

        No Tasks Available

        </div>

        `;

        updateStats();

        return;

    }

    tasks.forEach((task,index)=>{

        taskList.innerHTML+=`

<div class="task ${task.completed ? "completed":""}">

<div class="task-left">

<h3 class="task-title">

${task.title}

</h3>

<div class="task-info">

<span class="tag category">

${task.category}

</span>

<span class="tag ${task.priority.toLowerCase()}">

${task.priority}

</span>

<span class="tag date">

${task.date}

</span>

</div>

</div>

<div class="task-buttons">

<button class="complete-btn"

onclick="toggleTask(${index})">

<i class="fas fa-check"></i>

</button>

<button class="edit-btn"

onclick="editTask(${index})">

<i class="fas fa-pen"></i>

</button>

<button class="delete-btn"

onclick="deleteTask(${index})">

<i class="fas fa-trash"></i>

</button>

</div>

</div>

`;

    });

    updateStats();

}

/*==========================================
        ADD TASK
==========================================*/

addTaskBtn.addEventListener("click",()=>{

    if(taskInput.value.trim()===""){

        alert("Please Enter Task");

        return;

    }

    tasks.push({

        title:taskInput.value,

        category:category.value || "General",

        priority:priority.value || "Medium",

        date:dueDate.value || "No Date",

        completed:false

    });

    saveTasks();

    displayTasks();

    showToast("Task Added Successfully");

    taskInput.value="";
    category.value="";
    priority.value="";
    dueDate.value="";

});

/*==========================================
        DELETE TASK
==========================================*/

function deleteTask(index){

    if(confirm("Delete this task?")){

        tasks.splice(index,1);

        saveTasks();

        displayTasks();

        showToast("Task Deleted");

    }

}

/*==========================================
        COMPLETE TASK
==========================================*/

function toggleTask(index){

    tasks[index].completed=

    !tasks[index].completed;

    saveTasks();

    displayTasks();

}

/*==========================================
        LOAD
==========================================*/

displayTasks();

/*==========================================
        EDIT TASK
==========================================*/

function editTask(index){

    const task = tasks[index];

    const newTitle = prompt("Edit Task", task.title);

    if(newTitle === null) return;

    if(newTitle.trim()===""){

        alert("Task cannot be empty.");

        return;

    }

    task.title = newTitle.trim();

    saveTasks();

    displayTasks();

    showToast("Task Updated Successfully");

}

/*==========================================
        SEARCH TASK
==========================================*/

search.addEventListener("keyup", function(){

    const value = this.value.toLowerCase();

    const cards = document.querySelectorAll(".task");

    cards.forEach(card=>{

        const title = card.querySelector(".task-title").innerText.toLowerCase();

        if(title.includes(value)){

            card.style.display="flex";

        }

        else{

            card.style.display="none";

        }

    });

});

/*==========================================
        FILTER TASKS
==========================================*/

const filters = document.querySelectorAll(".filter");

filters.forEach(button=>{

    button.addEventListener("click",()=>{

        filters.forEach(btn=>btn.classList.remove("active"));

        button.classList.add("active");

        const type = button.dataset.filter;

        const cards = document.querySelectorAll(".task");

        cards.forEach(card=>{

            if(type==="all"){

                card.style.display="flex";

            }

            else if(type==="completed"){

                card.style.display=

                card.classList.contains("completed")

                ?"flex":"none";

            }

            else if(type==="pending"){

                card.style.display=

                card.classList.contains("completed")

                ?"none":"flex";

            }

        });

    });

});

/*==========================================
        DARK MODE
==========================================*/

const themeToggle = document.getElementById("themeToggle");

if(localStorage.getItem("theme")==="dark"){

    document.body.classList.add("dark");

    themeToggle.innerHTML='<i class="fas fa-sun"></i>';

}

themeToggle.addEventListener("click",()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeToggle.innerHTML='<i class="fas fa-sun"></i>';

    }

    else{

        localStorage.setItem("theme","light");

        themeToggle.innerHTML='<i class="fas fa-moon"></i>';

    }

});

/*==========================================
        ENTER KEY SUPPORT
==========================================*/

taskInput.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        addTaskBtn.click();

    }

});

/*==========================================
        DATE VALIDATION
==========================================*/

dueDate.addEventListener("change",()=>{

    const today = new Date().toISOString().split("T")[0];

    if(dueDate.value < today){

        alert("Please select today's or a future date.");

        dueDate.value="";

    }

});

/*==========================================
        RIPPLE EFFECT
==========================================*/

document.querySelectorAll("button").forEach(button=>{

button.addEventListener("click",function(e){

const ripple=document.createElement("span");

const rect=this.getBoundingClientRect();

const size=Math.max(rect.width,rect.height);

ripple.style.width=size+"px";

ripple.style.height=size+"px";

ripple.style.left=(e.clientX-rect.left-size/2)+"px";

ripple.style.top=(e.clientY-rect.top-size/2)+"px";

ripple.classList.add("ripple");

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});

/*==========================================
        INITIAL LOAD
==========================================*/

displayTasks();

console.log("CodSoft Task 2 Loaded Successfully");