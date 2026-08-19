import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function Register({ onLogin }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      onLogin(data.token, data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <section className="auth-aside">
        <div className="brand"><span className="brand-mark">+</span> Taskflow</div>
        <div className="aside-copy">
          <h1>Turn intentions into progress.</h1>
          <p>Start with a simple list that gives your best work somewhere to land.</p>
        </div>
        <div className="aside-note"><span>◒</span> Your next good day starts here.</div>
      </section>
      <section className="auth-main">
        <div className="auth-card">
          <p className="eyebrow">Get started</p>
          <h2>Build your calm workspace.</h2>
          <p className="subtext">Create an account and make your task list feel lighter.</p>
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="register-name">Your name</label>
          <input
            id="register-name"
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
          />
            </div>
            <div className="field">
              <label htmlFor="register-email">Email address</label>
          <input
            id="register-email"
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
          />
            </div>
            <div className="field">
              <label htmlFor="register-password">Password</label>
          <input
            id="register-password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
          />
            </div>
            {error && <p className="form-error">{error}</p>}
            <button className="primary-button" type="submit" disabled={loading}>
              {loading ? 'Creating workspace...' : 'Create workspace'}
            </button>
          </form>
          <p className="auth-switch">Already have an account? <Link to="/login">Sign in</Link></p>
        </div>
      </section>
    </main>
  );
}

export default Register;
