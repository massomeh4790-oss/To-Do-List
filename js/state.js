export let tasks = [];

export function setTask(newTask) {
  tasks = newTask;
}

export function addTask(newTask) {
  tasks.push(newTask);
}

export function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
}

export function inputChecked(id) {
  const taskObject = tasks.find((task) => task.id === id);
  taskObject.completed = true;
}

export function inputText(id) {
  const task = tasks.find((task) => task.id === id);
  task.isEditing = true;
}
