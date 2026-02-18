/**
 * Vanilla JS Todo App
 * Features: DOM manipulation, localStorage persistence, Fetch API integration
 */

// ============================================================================
// State Management
// ============================================================================
let todos = [];
let currentFilter = 'all';

// ============================================================================
// DOM Elements (initialized after DOM loads)
// ============================================================================
let todoForm, todoInput, todoList, emptyState, loadDemoBtn, clearAllBtn, filterButtons, countAll, countActive, countCompleted;

function initializeElements() {
  todoForm = document.getElementById('todoForm');
  todoInput = document.getElementById('todoInput');
  todoList = document.getElementById('todoList');
  emptyState = document.getElementById('emptyState');
  loadDemoBtn = document.getElementById('loadDemoBtn');
  clearAllBtn = document.getElementById('clearAllBtn');
  filterButtons = document.querySelectorAll('.tab-btn');
  countAll = document.getElementById('countAll');
  countActive = document.getElementById('countActive');
  countCompleted = document.getElementById('countCompleted');
}

// ============================================================================
// Todo Class
// ============================================================================
class Todo {
  constructor(text, id = Date.now(), completed = false) {
    this.id = id;
    this.text = text;
    this.completed = completed;
    this.createdAt = new Date().toISOString();
  }
}

// ============================================================================
// Local Storage Functions
// ============================================================================
const STORAGE_KEY = 'vanilla_js_todos';

function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error('Failed to save todos to localStorage:', error);
    showNotification('Failed to save todos', 'error');
  }
}

function loadTodos() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      todos = JSON.parse(stored);
      renderTodos();
      updateCounts();
    }
  } catch (error) {
    console.error('Failed to load todos from localStorage:', error);
    showNotification('Failed to load saved todos', 'error');
  }
}

// ============================================================================
// Fetch API - Load Demo Todos
// ============================================================================
async function loadDemoTodos() {
  try {
    loadDemoBtn.disabled = true;
    loadDemoBtn.textContent = 'Loading...';
    
    const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5');
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const demoTodos = await response.json();
    
    // Convert API todos to our Todo format
    const newTodos = demoTodos.map(todo => 
      new Todo(todo.title, todo.id, todo.completed)
    );
    
    // Append to existing todos (avoid duplicates by ID)
    newTodos.forEach(newTodo => {
      if (!todos.some(t => t.id === newTodo.id)) {
        todos.push(newTodo);
      }
    });
    
    saveTodos();
    renderTodos();
    updateCounts();
    showNotification('Demo todos loaded successfully!', 'success');
    
  } catch (error) {
    console.error('Failed to fetch demo todos:', error);
    showNotification('Failed to load demo todos. Check your connection.', 'error');
  } finally {
    loadDemoBtn.disabled = false;
    loadDemoBtn.textContent = 'Load Demo Todos';
  }
}

// ============================================================================
// CRUD Operations
// ============================================================================
function addTodo(text) {
  if (!text.trim()) {
    showNotification('Please enter a todo', 'error');
    return;
  }
  
  const todo = new Todo(text.trim());
  todos.unshift(todo); // Add to beginning
  saveTodos();
  renderTodos();
  updateCounts();
  showNotification('Todo added!', 'success');
}

function toggleTodo(id) {
  const todo = todos.find(t => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    saveTodos();
    renderTodos();
    updateCounts();
  }
}

function deleteTodo(id) {
  const index = todos.findIndex(t => t.id === id);
  if (index !== -1) {
    todos.splice(index, 1);
    saveTodos();
    renderTodos();
    updateCounts();
    showNotification('Todo deleted', 'success');
  }
}

function clearAllTodos() {
  if (todos.length === 0) {
    showNotification('No todos to clear', 'error');
    return;
  }
  
  if (confirm('Are you sure you want to delete all todos? This cannot be undone.')) {
    todos = [];
    saveTodos();
    renderTodos();
    updateCounts();
    showNotification('All todos cleared', 'success');
  }
}

// ============================================================================
// Filtering
// ============================================================================
function getFilteredTodos() {
  switch (currentFilter) {
    case 'active':
      return todos.filter(t => !t.completed);
    case 'completed':
      return todos.filter(t => t.completed);
    default:
      return todos;
  }
}

function setFilter(filter) {
  currentFilter = filter;
  
  // Update active tab styling
  filterButtons.forEach(btn => {
    if (btn.dataset.filter === filter) {
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
    } else {
      btn.classList.remove('active');
      btn.setAttribute('aria-selected', 'false');
    }
  });
  
  renderTodos();
}

// ============================================================================
// Rendering
// ============================================================================
function renderTodos() {
  const filteredTodos = getFilteredTodos();
  
  // Clear list
  todoList.innerHTML = '';
  
  // Show/hide empty state
  if (filteredTodos.length === 0) {
    emptyState.classList.add('visible');
    emptyState.setAttribute('aria-hidden', 'false');
    todoList.setAttribute('aria-busy', 'false');
    return;
  } else {
    emptyState.classList.remove('visible');
    emptyState.setAttribute('aria-hidden', 'true');
  }
  
  // Render each todo
  filteredTodos.forEach(todo => {
    const li = createTodoElement(todo);
    todoList.appendChild(li);
  });
  
  todoList.setAttribute('aria-busy', 'false');
}

function createTodoElement(todo) {
  const li = document.createElement('li');
  li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
  li.setAttribute('data-id', todo.id);
  li.setAttribute('role', 'listitem');
  
  li.innerHTML = `
    <input 
      type="checkbox" 
      class="todo-checkbox" 
      ${todo.completed ? 'checked' : ''}
      aria-label="Mark todo as ${todo.completed ? 'incomplete' : 'complete'}"
    >
    <span class="todo-text">${escapeHtml(todo.text)}</span>
    <div class="todo-actions">
      <button class="icon-btn delete-btn" aria-label="Delete todo">
        🗑️
      </button>
    </div>
  `;
  
  // Event listeners
  const checkbox = li.querySelector('.todo-checkbox');
  const deleteBtn = li.querySelector('.delete-btn');
  
  checkbox.addEventListener('change', () => toggleTodo(todo.id));
  deleteBtn.addEventListener('click', () => deleteTodo(todo.id));
  
  return li;
}

function updateCounts() {
  const activeTodos = todos.filter(t => !t.completed);
  const completedTodos = todos.filter(t => t.completed);
  
  countAll.textContent = todos.length;
  countActive.textContent = activeTodos.length;
  countCompleted.textContent = completedTodos.length;
}

// ============================================================================
// Notifications (simple inline toast)
// ============================================================================
function showNotification(message, type = 'info') {
  // Remove existing notifications
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();
  
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: ${type === 'error' ? 'var(--danger)' : 'var(--success)'};
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 12px;
    box-shadow: var(--shadow-lg);
    z-index: 1000;
    animation: slideInRight 0.3s ease-out;
    max-width: 300px;
  `;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease-in';
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from { transform: translateX(400px); opacity: 0; }
    to { transform: translateX(0); opacity: 1; }
  }
  @keyframes slideOutRight {
    from { transform: translateX(0); opacity: 1; }
    to { transform: translateX(400px); opacity: 0; }
  }
`;
document.head.appendChild(style);

// ============================================================================
// Utilities
// ============================================================================
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// ============================================================================
// Event Listeners
// ============================================================================
function attachEventListeners() {
  todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = todoInput.value;
    addTodo(text);
    todoInput.value = '';
    todoInput.focus();
  });

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      setFilter(btn.dataset.filter);
    });
  });

  loadDemoBtn.addEventListener('click', loadDemoTodos);
  clearAllBtn.addEventListener('click', clearAllTodos);
}

// ============================================================================
// Initialize App
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  initializeElements();
  attachEventListeners();
  loadTodos();
  updateCounts();
  
  // Set initial ARIA states
  todoList.setAttribute('aria-busy', 'false');
  
  console.log('✨ Vanilla JS Todo App initialized!');
});
