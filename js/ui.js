export const taskList = document.getElementById("taskList");
const completedCount = document.getElementById("completedCount");
const uncompletedCount = document.getElementById("uncompletedCount");
const popup = document.querySelector(".popup");
const popupMessage = document.getElementById("popup-message");
const popupClose = document.querySelector(".popup-close");

export function render(tasks) {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const html = `
        <li data-id="${task.id}" class="${task.completed ? "completed" : ""}">
            <div class="list">
              <input type="checkbox" class="task-checkbox" id="${task.id}" ${task.completed ? "checked" : ""} ${task.isEditing ? "disabled" : ""}/>
              ${task.isEditing ? `<input type="text" class="edit-input"  value="${task.value}"/>` : `<label class="input-label" for="task-${task.id}">${task.value}</label>`}
            </div>
            <div class="btn">
            <button class="edit-button">Edit</button>
            <button class="delete-button">Delete</button>
            </div> 
          </li>
       `;
    taskList.insertAdjacentHTML("beforeend", html);
  });
  // console.log(tasks);
  const completed = tasks.filter((task) => task.completed).length;
  const unCompleted = tasks.filter((task) => !task.completed).length;
  completedCount.textContent = completed;
  uncompletedCount.textContent = unCompleted;
}

export function showError(message) {
  popup.classList.remove("hidden");
  popupMessage.textContent = message;
}

export function hidePopup() {
  popup.classList.add("hidden");
}

popupClose.addEventListener("click", hidePopup);
popup.addEventListener("click", function (e) {
  if (e.target.classList.contains("popup")) {
    hidePopup();
  }
});
