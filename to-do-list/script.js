const input = document.querySelector("#input");
const button = document.querySelector("#btn");
const listContainer = document.querySelector("#container");

input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    button.click();
  }
});
button.addEventListener("click", function () {
  const task = document.createElement("li");
  task.classList.add("task");
  if (input.value === "") {
    alert("Enter a task");
    return;
  } else {
    task.textContent = input.value.trim();
  }

  // 1. Create the delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.innerHTML = "<i class='fa-solid fa-trash-can'></i> Delete";

  deleteBtn.classList.add("delete-btn");
  deleteBtn.style.marginLeft = "10px"; // Adds a tiny bit of spacing

  // 2. Add the click listener to the delete button
  deleteBtn.addEventListener("click", function () {
    task.remove(); // This deletes the specific 'li' element
  });

  // 3. Put the delete button inside your task ('li')
  task.appendChild(deleteBtn);

  listContainer.appendChild(task);

  input.value = "";
  input.focus();
});
