import React, { useState, useContext } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const { isAuthenticated } = useContext(AuthContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setIsSuccess(false);

    try {
      // This is where we will make a request to the backend API.
      console.log('Registering with:', { username, password });
      // const response = await fetch('/api/auth/register', { /* ... */ });
      // const data = await response.json();

      // Simulating a successful registration for now:
      // if (response.ok) {
      //   setMessage('Registration successful! You can now log in.');
      //   setIsSuccess(true);
      //   setUsername('');
      //   setPassword('');
      // } else {
      //   setMessage(data.message || 'Registration failed.');
      // }
      
      setMessage('Registration successful! Please proceed to login.');
      setIsSuccess(true);
      setUsername('');
      setPassword('');

    } catch (error) {
      console.error('Registration error:', error);
      setMessage('An error occurred during registration.');
    }
  };

  // If user is already authenticated, redirect them to the dashboard
  if (isAuthenticated) {
    return <Navigate to="/dashboard" />;
  }

  return (
    <div>
      <h2>Register</h2>
      {isSuccess ? (
        <div>
          <p>{message}</p>
          <Link to="/login">Go to Login</Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div>
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button type="submit">Register</button>
        </form>
      )}
      {!isSuccess && message && <p>{message}</p>}
    </div>
  );
};

export default Register;
