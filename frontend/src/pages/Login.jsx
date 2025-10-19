import React, { useState, useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const { login, isAuthenticated } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      console.log('Logging in with:', { username, password });

      // In a real app, your API would return a token and user info.
      // const response = await fetch('/api/auth/login', { /* ... */ });
      // const data = await response.json(); // e.g., { token: '...', user: { username: '...' } }

      // Simulating a successful API response:
      const simulatedApiResponse = {
        token: '12345abcdef',
        user: { username: username } 
      };

      // if (response.ok) {
      //   login(data); // Pass the entire auth state object to the context
      // } else {
      //   setMessage(data.message || 'Login failed.');
      // }
      
      login(simulatedApiResponse);
      setMessage('Login successful!');

    } catch (error) {
      console.error('Login error:', error);
      setMessage('An error occurred during login.');
    }
  };

  if (isAuthenticated) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="login-username">Username:</label>
          <input
            type="text"
            id="login-username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="login-password">Password:</label>
          <input
            type="password"
            id="login-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Login</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default Login;
