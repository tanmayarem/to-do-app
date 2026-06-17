const apiUrl = 'http://localhost:5000/todos';

const todoInput = document.getElementById('todo-input');
const addButton = document.getElementById('add-button');
const todosContainer = document.getElementById('todos');

async function fetchTodos() {
  try {
    const response = await fetch(apiUrl);
    const todos = await response.json();
    renderTodos(todos);
  } catch (error) {
    todosContainer.innerHTML = '<p class="empty">Unable to load todos.</p>';
    console.error(error);
  }
}

function renderTodos(todos) {
  if (!todos.length) {
    todosContainer.innerHTML = '<p class="empty">No todos yet. Add one above.</p>';
    return;
  }

  todosContainer.innerHTML = todos
    .map(
      todo => `
      <div class="todo ${todo.completed ? 'completed' : ''}">
        <div class="task">${todo.completed ? '✅ ' : ''}${escapeHtml(todo.task)}</div>
        <div class="actions">
          <button class="complete" data-id="${todo.id}">${todo.completed ? 'Completed' : 'Complete'}</button>
          <button class="delete" data-id="${todo.id}">Delete</button>
        </div>
      </div>`
    )
    .join('');

  document.querySelectorAll('.complete').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.id;
      markComplete(id);
    });
  });

  document.querySelectorAll('.delete').forEach(button => {
    button.addEventListener('click', () => {
      const id = button.dataset.id;
      deleteTodo(id);
    });
  });
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

async function addTodo() {
  const task = todoInput.value.trim();
  if (!task) return;

  try {
    await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ task })
    });
    todoInput.value = '';
    fetchTodos();
  } catch (error) {
    console.error(error);
  }
}

async function markComplete(id) {
  try {
    await fetch(`${apiUrl}/${id}`, {
      method: 'PUT'
    });
    fetchTodos();
  } catch (error) {
    console.error(error);
  }
}

async function deleteTodo(id) {
  try {
    await fetch(`${apiUrl}/${id}`, {
      method: 'DELETE'
    });
    fetchTodos();
  } catch (error) {
    console.error(error);
  }
}

addButton.addEventListener('click', addTodo);
window.addEventListener('load', fetchTodos);
