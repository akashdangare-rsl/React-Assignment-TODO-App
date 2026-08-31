import { useState } from 'react';
import './App.css';
import { TodoFilters } from './TodoFilters';

function App() {
  const [todos, setTodos] = useState([]);
  const [todoInput, setTodoInput] = useState('');
  const [activeFilter, setActiveFilter] = useState('ALL');

  const [editingIndex, setEditingIndex] = useState(null);
  const [editInput, setEditInput] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    if (!todoInput.trim()) return;
    setTodos([...todos, { text: todoInput.trim(), done: false, id: Date.now() }]);
    setTodoInput('');
  };

  const markDone = (id) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, done: true } : todo));
  };

  const startEdit = (todo) => {
    setEditingIndex(todo.id);
    setEditInput(todo.text);
  };

  const confirmEdit = (id) => {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, text: editInput } : todo));
    setEditingIndex(null);
    setEditInput('');
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditInput('');
  };

  const deleteTodo = (id) => {
    if (window.confirm("Are you sure you want to delete this todo?")) {
      setTodos(todos.filter(todo => todo.id !== id));
    }
  };

  let filteredTodos = todos;
  if (activeFilter === 'DONE') {
    filteredTodos = todos.filter(t => t.done);
  } else if (activeFilter === 'TODO') {
    filteredTodos = todos.filter(t => !t.done);
  }

  const completedTodos = filteredTodos.filter(t => t.done);
  const pendingTodos = filteredTodos.filter(t => !t.done);
  const displayTodos = [...completedTodos, ...pendingTodos];

  return (
    <div className="app-container">
      <h2 className="section-title">TodoInput</h2>
      <div className="input-card">
        <form onSubmit={handleAdd} className="add-form">
          <div className="input-group">
            <span className="input-icon">📘</span>
            <input
              type="text"
              placeholder="New Todo"
              value={todoInput}
              onChange={(e) => setTodoInput(e.target.value)}
              className="new-todo-input"
            />
          </div>
          <button type="submit" className="add-button">
            Add new task
          </button>
        </form>
      </div>

      <h2 className="section-title">TodoList</h2>

      {todos.length > 0 && (
        <TodoFilters activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
      )}

      {todos.length === 0 ? (
        <p className="no-data">No todo is available</p>
      ) : displayTodos.length === 0 ? (
        <p className="no-data">{activeFilter === 'DONE' ? 'no todos completed' : 'No todo is available'}</p>
      ) : (
        <div className="todo-list">
          {displayTodos.map(todo => (
            <div key={todo.id} className="todo-item">
              {editingIndex === todo.id ? (
                <div className="edit-mode">
                  <input
                    type="text"
                    value={editInput}
                    onChange={e => setEditInput(e.target.value)}
                    className="edit-input"
                  />
                  <div className="edit-actions">
                    <button className="confirm-btn" onClick={() => confirmEdit(todo.id)}>Confirm</button>
                    <button className="cancel-btn" onClick={cancelEdit}>Cancel</button>
                  </div>
                </div>
              ) : (
                <div className="view-mode">
                  <span className={`todo-text ${todo.done ? 'done-text' : ''}`}>
                    {todo.text}
                  </span>
                  <div className="todo-actions">
                    <input
                      type="checkbox"
                      checked={todo.done}
                      onChange={() => markDone(todo.id)}
                      disabled={todo.done}
                      className="todo-checkbox"
                    />

                    {!todo.done && (
                      <button className="edit-btn" onClick={() => startEdit(todo)}>Edit</button>
                    )}

                    <button className="delete-btn" onClick={() => deleteTodo(todo.id)}>Delete</button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
