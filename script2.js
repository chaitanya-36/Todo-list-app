// access DOM elements

let tasks = [];

const input = document.getElementById("todo-input")
const addBtn = document.getElementById("add-btn")
const todoList = document.getElementById("todo-list") // ul


input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        storeTask();
        renderTask();
    }
});

// All tasks will be storing in an array. tasks = []
// array is the source of truth. 

addBtn.addEventListener("click", function () {

  if (input.value.trim() === "") {
    return; 
  }

  storeTask();
  renderTask();
  
})




function storeTask() {
  const task = input.value
  tasks.push({text: task, completed: false});

  localStorage.setItem("tasks", JSON.stringify(tasks));


  input.value = "";
  console.log(tasks);
}


function renderTask() {

  todoList.innerHTML = "";

  for(let i= 0; i<tasks.length; i++) {
    var li = document.createElement("li"); 
    li.classList.add("li");

    let checkBox = document.createElement("input");
    checkBox.classList.add("checkbox");
    checkBox.type = "checkbox";

    checkBox.checked = tasks[i].completed;           // sync with completed (object). 

    checkBox.addEventListener("change", function () {
        tasks[i].completed = checkBox.checked;
        renderTask();  // re-render UI
    });



    let span = document.createElement("span");
    span.textContent = tasks[i].text;      // Because, now tasks[i] is an object.
    span.classList.add("checkbox-span");


    const del = document.createElement("button");

    li.appendChild(checkBox); 

    li.appendChild(span);
    li.appendChild(del);
    
    todoList.appendChild(li);




    li.addEventListener("click", function () {
      tasks[i].completed = !tasks[i].completed;
      localStorage.setItem("tasks", JSON.stringify(tasks))  //the rule is modify array-> save -> render
      console.log(tasks);

      renderTask(); 

    })

    if(tasks[i].completed === true) {
        span.classList.add("completed");
    }


    del.innerHTML = "Delete";
    del.classList.add("delete-button");



    del.addEventListener("click", function (e) {
      e.stopPropagation();   // It stops the event from moving upward to parent elements. 
      tasks.splice(i, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks))

      console.log(tasks)

      renderTask();          //because UI must rebuild from updated array. 
      
    })
    
  }




}

const savedTasks = localStorage.getItem("tasks"); 

if(savedTasks) {
  tasks = JSON.parse(savedTasks) 
  renderTask();
}


// Level 1- store tasks in array. 
// Level 2- convert tasks into objects.
// Level 3- Toggle complete task. (use of completed- key). 
// Level 4- Store array in browsers storage 


