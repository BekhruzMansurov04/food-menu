import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './AuthForm.css';


const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Register data:', form);
  };

  return (
    <>
      <div className="auth-page">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h1>Register</h1>
          <p className="auth-subtitle">Create an account to get started.</p>

          <label>Full Name</label>
          <input
            type="text"
            name="name"
            placeholder="John Doe"
            value={form.name}
            onChange={handleChange}
            required
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            required
          />

          <label>Password</label>
          <input
            type="password"
            name="password"
            placeholder="••••••••"
            value={form.password}
            onChange={handleChange}
            required
          />

          <button type="submit" className="auth-btn">Register</button>

          <p className="auth-footer">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
      

    </> 
  );
};

export default Register;
