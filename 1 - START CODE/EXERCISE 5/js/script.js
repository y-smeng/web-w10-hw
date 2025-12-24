// ----------------------------------------------------------------------------
// FUNCTIONS
// ----------------------------------------------------------------------------

function addItem() {
  // 1- Create a new task
  // TODO
  const newTask = {};
  //  2- Set the description from the text field
  // TODO
  const descriptionInput = document.getElementById("description");
  newTask.description = descriptionInput.value;
  // 3- Set the priority from select field
  // TODO
  const prioritySelect = document.getElementById("priority");
  newTask.priority = prioritySelect.value;
  // 4- Add the new object to the array
  // TODO
  tasks.push(newTask);
  console.log(tasks);
}

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------

let tasks = [];

// run the function addItem when you click on the button
let addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);
