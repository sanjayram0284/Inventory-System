import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Login.css';

const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const toggleForm = () => {
    setIsSignUp(!isSignUp);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle Sign Up
  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
      alert('Registration Successful! You can now sign in.');
      setIsSignUp(false);
    } catch (error) {
      alert('Error registering user: ' + error.response?.data.message);
    }
  };

  // Handle Sign In
  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/login', {
        email: formData.email,
        password: formData.password,
      });

      localStorage.setItem('token', response.data.token);

      // Redirect based on role
      const redirectResponse = await axios.post('http://localhost:5000/api/redirect', { role: response.data.role });
      navigate(redirectResponse.data.redirectTo);
    } catch (error) {
      alert('Login failed: ' + error.response?.data.message);
    }
  };

  return (
    <div className="login-body">
      <div className={`login-container ${isSignUp ? 'sign-up-mode' : ''}`}>
        <div className="login-forms-container">
          {/* Sign In Form */}
          <div className="login-form-container login-sign-in-container">
            <form className="login-form" onSubmit={handleSignIn}>
              <h1>Sign In</h1>
              <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
              <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
              <a href="#">Forgot your password?</a>
              <button type="submit">Sign In</button>
            </form>
          </div>

          {/* Sign Up Form */}
          <div className="login-form-container login-sign-up-container">
            <form className="login-form" onSubmit={handleSignUp}>
              <h1>Create Account</h1>
              <input type="text" name="name" placeholder="Name" onChange={handleChange} required />
              <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
              <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
              <button type="submit">Sign Up</button>
            </form>
          </div>
        </div>

        <div className="login-overlay-container">
          <div className="login-overlay">
            <div className="login-overlay-panel login-overlay-left">
              <h1>Welcome Back!</h1>
              <p>To keep connected, please login with your personal info</p>
              <button className="login-ghost" onClick={toggleForm}>Sign In</button>
            </div>
            <div className="login-overlay-panel login-overlay-right">
              <h1>Hello, Friend!</h1>
              <p>Enter your personal details and start your journey with us</p>
              <button className="login-ghost" onClick={toggleForm}>Sign Up</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
