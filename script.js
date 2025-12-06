let data1 = [
    {
        title: "Networking - CCNA4 - CCNP",
        date: "15/09/2009",
        isDone: false
    },
    
    {
        title: "Html5 - Javascript ES6",
        date: "15/02/2010",
        isDone: true
    },
    {
        title: "Css3 - Tailwind",
        date: "15/05/2012",
        isDone: true
    },
    {
        title: "Php/MySql - Zend - Laravel - Symphony",
        date: "15/06/2012",
        isDone: false
    },
    
    {
        title: "React JS + Native - Vue JS",
        date: "15/07/2012",
        isDone: true
    },
    {
        title: "Git - GitHub - GitLab",
        date: "15/09/2012",
        isDone: true
    },
    {
        title: "C# , Asp.net",
        date: "15/10/2012",
        isDone: false
    },
    
    {
        title: "Java(J2EE, Spring, Hibernate) - Android",
        date: "26/01/2013",
        isDone: false
    },
    {
        title: "Objective C - Flutter - Swift",
        date: "15/06/2013",
        isDone: true
    },
    
    
    {
        title: "Docker - AWS - Azure Cloud",
        date: "15/09/2013",
        isDone: true
    },
    
    {
        title: "DevOps",
        date: "15/09/2014",
        isDone: false
    },
    
    {
        title: "AI artificial intelligence",
        date: "15/09/2014",
        isDone: true
    }
];

let data = [
    {
        title: "Networking - CCNA4 - CCNP",
        date: "15/09/2009",
        isDone: false
    },
    
    {
        title: "Html5 - Javascript ES6",
        date: "15/02/2010",
        isDone: true
    },
    {
        title: "Css3 - Tailwind",
        date: "15/05/2012",
        isDone: true
    },
    
    {
        title: "AI artificial intelligence",
        date: "15/09/2014",
        isDone: true
    }
];


let alltasks = document.querySelector(".alltasks");

getDataFromStorage();
showTasks(data);


//// SHOW TASKS ////////////////////////////////////
function showTasks(){

alltasks.innerHTML = "";


data.forEach(function(elem,index) {
    //console.log(data[index])
    
    let icondel = document.createElement("i");
    let iconcheck = document.createElement("i");
    let iconedit = document.createElement("i");
    let iconArrowBefore = document.createElement("i");
    let del = document.createElement("div");
    let check = document.createElement("div");
    let edit = document.createElement("div");
    let linkdel = document.createElement("a");
    let linkcheck = document.createElement("a");
    let linkedit = document.createElement("a");
    let taskactions = document.createElement("div");
    let h3 = document.createElement("h3");
    let span = document.createElement("span");
    let tasktitle = document.createElement("div");
    let taskstable = document.createElement("div");
    let arrowBefore = document.createElement("div");
    
    
    linkdel.setAttribute("href","#del");
    linkcheck.setAttribute("href","#check");
    linkedit.setAttribute("href","#edit");
    


    taskstable.setAttribute("class", "tasksTable");
    tasktitle.setAttribute("class", "taskTitle");
    taskactions.setAttribute("class", "taskActions");

    span.setAttribute("class", "spandate")

    del.setAttribute("class", "circular delete");
    //del.setAttribute("taskindex", index)
/////////////////// add delete event listner to delete btn

del.addEventListener("click", ()=>{
    deleteTask(index);
    })

////////////////// end add event listeer to delete btn
    //console.log(del)

    if(elem.isDone){
        check.setAttribute("class", "circular checks correct");
        //console.log(check.parentElement)
        //check.parentElement.parentElement.parentElement.style.backgroundColor = "rgb(0 255 0)";
        check.addEventListener("click", function(){
            completed(index)
          //console.log(this.parentElement.parentElement.parentElement)
        })
    }
    else{
        check.setAttribute("class", "circular checks notdone");
        check.addEventListener("click", function(){
            completed(index)
        })
    }
    
  /*   check.addEventListener("click", function(){
        this.getAttrib
    });
 */
    edit.setAttribute("class", "circular edit");

    /////////////////// add event listner to edit btn

    edit.addEventListener("click", () => {
        editTask(index)
    })
/////////////////// add  event listner to edit btn

    icondel.setAttribute("class", "bxr bx-trash");
    if(elem.isDone){
        iconcheck.setAttribute("class", "bxr bx-check-circle")
    }
         else{
        iconcheck.setAttribute("class", "bxr  bx-x-circle");
    }
    iconedit.setAttribute("class", "bxr bx-edit");
    iconArrowBefore.setAttribute("class", "bxr  bx-arrow-in-right-circle-half")
    arrowBefore.setAttribute("class", "arrowbefore");

    h3.textContent = elem.title;
    span.textContent = elem.date;
    
    del.appendChild(icondel);
    check.appendChild(iconcheck);
    edit.appendChild(iconedit);

    linkdel.appendChild(del)
    linkcheck.appendChild(check)
    linkedit.appendChild(edit)

    tasktitle.appendChild(h3);
    tasktitle.appendChild(span);

    arrowBefore.appendChild(iconArrowBefore)
    taskstable.appendChild(arrowBefore);
    taskstable.appendChild(tasktitle);

    

    taskactions.appendChild(linkdel);
    taskactions.appendChild(linkcheck);
    taskactions.appendChild(linkedit);

    taskstable.appendChild(taskactions);
    alltasks.appendChild(taskstable);

    ////////// For the before icon in front of not done tasks

    document.querySelector(".arrowbefore").style.color = "white"

    ///////////////////////
}) 

let checks = document.querySelectorAll(".checks");
checks.forEach((btn) =>{
    if(btn.getAttribute("class").includes("correct")){
        btn.parentElement.parentElement.parentElement.style.backgroundColor ="rgba(76, 252, 76, 1)"
    }
    else{
        btn.parentElement.parentElement.parentElement.style.backgroundColor ="rgba(235, 57, 57, 1)"

    }
})

}

//// SHOW TASKS END ////////////////////////////////////

let addBtn = document.querySelector(".add");

addBtn.addEventListener("click", ()=>{
    let taskName = prompt("nom de la tâche s'il vous plait !!");
    let newDate = new Date();
    if(taskName !== null && taskName != ""){
    let userTask = {
        title: taskName,
        date: newDate.toLocaleDateString(),
        isDone: false
    }
    addTask(userTask);
    showTasks();
}
})

// Add a task function
function addTask(atask){
    data.push(atask);
    storeDataLocally();

}

//Delete a task function
function deleteTask(idTask){
    if(confirm(`Voulez vous supprimer cette tâche ${data[idTask].title} définitivement ?`))
        {
    data.splice(idTask,1);
    storeDataLocally();

        }
        showTasks();

}

// Edit a task function
function editTask(idTask){

    let newTitle = prompt("Enter the new title for this task please !",data[idTask].title) ;
    newTitle !== null && newTitle.trim() !== "" ?data[idTask].title = newTitle:"";
    storeDataLocally();
    showTasks();
}


// isDone Function

function completed(idTask){
    data[idTask].isDone?data[idTask].isDone = false:data[idTask].isDone = true;
    storeDataLocally();
    showTasks();
}


///// Storage Function

function storeDataLocally(){
        localStorage.setItem("tasks", JSON.stringify(data));
}

function getDataFromStorage(){
    data = JSON.parse(localStorage.getItem("tasks")) ?? [];
}
/////