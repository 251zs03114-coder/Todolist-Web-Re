const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', () => {
  const taskText = taskInput.value.trim();
  if (!taskText) return;
  
  const li = document.createElement('li');
  li.textContent = taskText;
  li.addEventListener('click', () => {
    li.classList.toggle('done');
  });
  li.addEventListener('dblclick', () => {
    taskList.removeChild(li);
  });
  
  taskList.appendChild(li);
  taskInput.value = '';
});
