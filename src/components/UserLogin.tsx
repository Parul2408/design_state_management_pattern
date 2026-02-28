// ============================================
// USER LOGIN COMPONENT
// Simple login form with user context
// ============================================

import { useState } from 'react';
import type { FormEvent } from 'react';
import { useUser } from '../context/UserContext';
import './UserLogin.css';
import { FaUserCircle } from 'react-icons/fa';
import { FiLogOut } from 'react-icons/fi';

/**
 * UserLogin Component
 * 
 * STATE PATTERN: useState + Context API
 * - Local state for form inputs
 * - Context for global user state
 */
export const UserLogin = () => {
  const { user, login, logout } = useUser();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (name && email) {
      login(name, email);
      setName('');
      setEmail('');
    }
  };

  if (user) {
    return (
      <div className="user-info">
        <span><FaUserCircle style={{ verticalAlign: 'middle', marginRight: 4 }} /> {user.name}</span>
        <button onClick={logout} className="logout-btn" aria-label="Logout">
          <FiLogOut style={{ verticalAlign: 'middle', marginRight: 2 }} /> Logout
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="login-form">
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="login-input"
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="login-input"
        required
      />
      <button type="submit" className="login-btn">Login</button>
    </form>
  );
};
