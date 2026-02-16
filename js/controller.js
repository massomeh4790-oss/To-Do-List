import {
  setTask,
  addTask,
  tasks,
  deleteTask,
  inputChecked,
  inputText,
} from "./state.js";
import { saveToLocalStorage, loadFromLocalStorage } from "./storage.js";
import { render, showError, taskList } from "./ui.js";

const input = document.getElementById("task-input");
const addBtn = document.querySelector(".addTask");

const clearInput = function () {
  input.value = "";
};

const addNewTask = function () {
  const value = input.value.trim();
  if (!value) {
    showError("Input can not be empty 🙂!!");
    clearInput();
    return;
  }

  if (input.value.length > 30) {
    showError(`Sorry! but it's too long 🤐`);
    clearInput();
    return;
  }
  if (tasks.length >= 5) {
    showError("Oops you've reached the limit 😭");
    clearInput();
    return;
  }

  const newTask = {
    value: input.value,
    id: Date.now(),
    completed: false,
    isEditing: false,
  };

  addTask(newTask);
  saveToLocalStorage(tasks);
  render(tasks);

  clearInput();
};

const init = function () {
  const data = loadFromLocalStorage();
  setTask(data);
  render(tasks);

  input.addEventListener("keydown", function (e) {
    if (e.key === "Enter") addNewTask();
  });
  addBtn.addEventListener("click", addNewTask);

  taskList.addEventListener("click", function (e) {
    const btn = e.target.closest(".delete-button");
    if (!btn) return;
    const li = btn.closest("li");
    const id = +li.dataset.id;

    deleteTask(id);
    saveToLocalStorage(tasks);
    render(tasks);
  });

  taskList.addEventListener("change", function (e) {
    const checkbox = e.target.closest(".task-checkbox");
    if (!checkbox) return;
    const li = checkbox.closest("li");
    const id = +li.dataset.id;

    inputChecked(id);
    saveToLocalStorage(tasks);
    render(tasks);
  });

  taskList.addEventListener("click", function (e) {
    const btn = e.target.closest(".edit-button");
    if (!btn) return;
    const li = btn.closest("li");
    const id = +li.dataset.id;
    inputText(id);
    saveToLocalStorage(tasks);
    render(tasks);
  });

  taskList.addEventListener("keydown", function (e) {
    if (!e.target.classList.contains("edit-input")) return;

    if (e.key === "Enter") {
      const li = e.target.closest("li");
      const id = +li.dataset.id;
      const value = e.target.value;
      const task = tasks.find((task) => task.id === id);
      task.value = value;
      task.isEditing = false;
      saveToLocalStorage(tasks);
      render(tasks);
    }
  });
  const newFeature = function () {
    console.log("Welcome to the application");
  };
  newFeature();
};
init();
