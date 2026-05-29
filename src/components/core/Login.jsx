import React, { useState } from 'react';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';
import './Login.css';

export default function Login({ onLoginSuccess }) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const trimmedPass = password.trim();

    if (trimmedPass === 'WGL') {
      sessionStorage.setItem('weguide_auth', 'true');
      onLoginSuccess();
    } else {
      setError('Incorrect password. Please try again!');
    }
  };

  return (
    <div className="loginContainer">
      {/* ---------- Abstract Floating SVG Background Shapes ---------- */}
      <div className="backgroundShapes">
        {/* Shape 1: C-shape (Top Middle) */}
        <svg className="shape shape1" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 15 A35 35 0 1 0 85 50" stroke="url(#blueGrad1)" strokeWidth="18" strokeLinecap="round" />
          <defs>
            <linearGradient id="blueGrad1" x1="0" y1="0" x2="100" y2="100">
              <stop offset="0%" stopColor="#00f2fe" />
              <stop offset="100%" stopColor="#4facfe" />
            </linearGradient>
          </defs>
        </svg>

        {/* Shape 2: Wave / N-shape (Middle Left) */}
        <svg className="shape shape2" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 80 Q 40 20 60 50 T 100 20" stroke="url(#blueGrad2)" strokeWidth="16" strokeLinecap="round" />
          <defs>
            <linearGradient id="blueGrad2" x1="20" y1="80" x2="100" y2="20">
              <stop offset="0%" stopColor="#a1c4fd" />
              <stop offset="100%" stopColor="#c2e9fb" />
            </linearGradient>
          </defs>
        </svg>

        {/* Shape 3: 3D Spiral / Coil (Middle Right) */}
        <svg className="shape shape3" viewBox="0 0 150 250" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 40 C 90 20, 130 80, 70 120 C 10 160, 140 180, 80 220" stroke="url(#blueGrad3)" strokeWidth="18" strokeLinecap="round" />
          <defs>
            <linearGradient id="blueGrad3" x1="0" y1="0" x2="150" y2="250">
              <stop offset="0%" stopColor="#00c6ff" />
              <stop offset="100%" stopColor="#0072ff" />
            </linearGradient>
          </defs>
        </svg>

        {/* Shape 4: Large U-shape / curved tube (Bottom Left) */}
        <svg className="shape shape4" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M25 25 C 25 100, 175 100, 175 25" stroke="url(#blueGrad4)" strokeWidth="22" strokeLinecap="round" />
          <defs>
            <linearGradient id="blueGrad4" x1="25" y1="25" x2="175" y2="25">
              <stop offset="0%" stopColor="#188df2" stopOpacity="0.4" />
              <stop offset="50%" stopColor="#2ea1f2" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#85d3f2" stopOpacity="0.3" />
            </linearGradient>
          </defs>
        </svg>

        {/* Shape 5: Smaller wave (Middle Left sub-shape) */}
        <svg className="shape shape5" viewBox="0 0 80 50" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 40 Q 30 10 50 30 T 70 10" stroke="url(#blueGrad5)" strokeWidth="12" strokeLinecap="round" />
          <defs>
            <linearGradient id="blueGrad5" x1="0" y1="0" x2="80" y2="50">
              <stop offset="0%" stopColor="#89f7fe" />
              <stop offset="100%" stopColor="#66a6ff" />
            </linearGradient>
          </defs>
        </svg>

        {/* Shape 6: Double wave (Bottom Middle) */}
        <svg className="shape shape6" viewBox="0 0 100 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10 30 Q 30 15 50 30 T 90 30" stroke="url(#blueGrad6)" strokeWidth="10" strokeLinecap="round" />
          <defs>
            <linearGradient id="blueGrad6" x1="0" y1="30" x2="100" y2="30">
              <stop offset="0%" stopColor="#48c6ef" />
              <stop offset="100%" stopColor="#6f86d6" />
            </linearGradient>
          </defs>
        </svg>

        {/* Shape 7: Large background wave (Bottom Right) */}
        <svg className="shape shape7" viewBox="0 0 200 150" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 90 Q 60 40 100 80 T 180 50" stroke="url(#blueGrad7)" strokeWidth="26" strokeLinecap="round" />
          <defs>
            <linearGradient id="blueGrad7" x1="20" y1="90" x2="180" y2="50">
              <stop offset="0%" stopColor="#0a53a8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#2c89f5" stopOpacity="0.4" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* ---------- Glassmorphism Card ---------- */}
      <div className="loginCard">
        <div className="logoContainer">
          <img src="/logo.png" alt="We Guide Logo" className="logoImg" />
        </div>

        <h2 className="loginTitle">Login</h2>

        <form onSubmit={handleSubmit} className="loginForm">
          {/* Password field */}
          <div className="inputGroup">
            <label className="inputLabel">Password</label>
            <div className="inputWrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                className="loginInput passwordInput"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="passwordToggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="feedbackPanel feedbackError">
              <AlertCircle size={16} />
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className="submitBtn">
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
}
