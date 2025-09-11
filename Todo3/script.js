const inputField = document.getElementById("input");
const addTaskField = document.getElementById("addTask");
const taskList = document.getElementById("taskList");

addTaskField.addEventListener("click", () => {
  const input = inputField.value;

  if (input.trim() === "") {
    alert("Please enter the task");
    return;
  }

  const taskLists = document.createElement("div");
  taskLists.classList.add("task");
  taskLists.innerHTML = `
     <div style="display:flex;         justify-content:space-between;
     margin-top:15px; background-color:white; padding-left:25px;
     padding-right:25px; 
     border-radius:4px; ">

      <div style="display:flex; 
                  gap:5px;">
      <input type="checkbox" class="markDone">
        <p>${input}</p>
      </div>
      <div>
        <button class="deleteItem" style="
          padding: 5px;
          background-color: blue;
          color: white;
          border-radius: 5px;
          border: none;
          cursor: pointer;
          margin-top:10px;
        ">Delete</button>
      </div>
    </div>
  `;

  taskList.appendChild(taskLists);
  inputField.value = "";
});

taskList.addEventListener("click", (event) => {
  console.log(event);
  if (event.target.classList.contains("deleteItem")) {
    const taskItem = event.target.closest(".task");
    taskItem.remove();
  }

  if (event.target.classList.contains("markDone")) {
    const taskMark = event.target.parentElement;
    const taskText = taskMark.querySelector("p");

    if (event.target.checked) {
      taskMark.style.backgroundColor = "#f2f2f2";
      taskText.style.textDecoration = "line-through";
    } else {
      taskMark.style.backgroundColor = "white";
      taskText.style.textDecoration = "none";
    }
  }
});
