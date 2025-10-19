import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { authState } = useContext(AuthContext);
  const [todos, setTodos] = useState([
    { id: 1, text: 'This is a sample to-do', completed: false },
    { id: 2, text: 'You can add more!', completed: false },
  ]);
  const [newTodo, setNewTodo] = useState('');

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    
    // In the future, this will make an API call to the backend.
    const newId = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 1;
    setTodos([...todos, { id: newId, text: newTodo, completed: false }]);
    setNewTodo('');
  };

  return (
    <div>
      {/* Personalized Welcome Message */}
      <h2>Welcome, {authState?.user?.username || 'User'}!</h2>
      <p>This is your protected dashboard. Only logged-in users can see this.</p>

      {/* To-Do List Section */}
      <div className="todo-container">
        <h3>My To-Do List</h3>
        <form onSubmit={handleAddTodo}>
          <input
            type="text"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            placeholder="Add a new to-do..."
          />
          <button type="submit">Add</button>
        </form>
        <ul>
          {todos.map(todo => (
            <li key={todo.id} style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
              {todo.text}
              {/* In the future, we'll add update and delete buttons here */}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
