// ============================================
// TaskFlow — Interactive To-Do List App
// Workshop 4: JavaScript DOM Manipulation
// ============================================

// Objective 2: Selecting Elements
const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');

// Load saved tasks (Objective 3: Working with attributes & localStorage)
let tasks = JSON.parse(localStorage.getItem('taskflow.tasks') || '[]');

// Objective 5: Render Tasks Dynamically
function renderTasks() {
  list.innerHTML = ''; // Clear current list

  tasks.forEach((task, i) => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.done ? ' done' : '');
    li.setAttribute('data-index', i);

    // Label (task text)
    const span = document.createElement('span');
    span.className = 'label';
    span.textContent = task.text;
    span.contentEditable = false;

    // Controls container
    const controls = document.createElement('div');

    // Done/Undo button
    const toggleBtn = document.createElement('button');
    toggleBtn.textContent = task.done ? 'Undo' : 'Done';
    toggleBtn.className = 'button-small';
    toggleBtn.addEventListener('click', () => toggleDone(i));

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'button-small';
    editBtn.addEventListener('click', () => editTask(i, span));

    // Delete button
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.className = 'button-small';
    delBtn.addEventListener('click', () => deleteTask(i));

    // Assemble task item
    controls.append(toggleBtn, editBtn, delBtn);
    li.append(span, controls);
    list.appendChild(li);
  });
}

// Objective 3 & 5: Add New Task
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.push({ text, done: false });
  input.value = '';
  saveAndRender();
});

// Objective 4: Toggle Done (Changing Classes/Attributes)
function toggleDone(index) {
  tasks[index].done = !tasks[index].done;
  saveAndRender();
}

// Objective 3: Edit Task Content
function editTask(index, spanEl) {
  const original = tasks[index].text;
  spanEl.contentEditable = true;
  spanEl.focus();

  // Save changes on Enter or blur
  function finishEdit(e) {
    if (e.type === 'keypress' && e.key !== 'Enter') return;
    e.preventDefault();
    spanEl.contentEditable = false;
    const newText = spanEl.textContent.trim();
    tasks[index].text = newText || original;
    spanEl.removeEventListener('blur', finishEdit);
    spanEl.removeEventListener('keypress', finishEdit);
    saveAndRender();
  }

  spanEl.addEventListener('blur', finishEdit);
  spanEl.addEventListener('keypress', finishEdit);
}

// Objective 3: Delete Task
function deleteTask(index) {
  tasks.splice(index, 1);
  saveAndRender();
}

// Save to localStorage and re-render (Objective 3)
function saveAndRender() {
  localStorage.setItem('taskflow.tasks', JSON.stringify(tasks));
  renderTasks();
}

// Initial Render
renderTasks();