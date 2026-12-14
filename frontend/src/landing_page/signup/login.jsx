import React, { useState } from 'react';
import axios from 'axios';

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // 1. .env file se URLs lein (with localhost fallback)
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3002';
  const DASHBOARD_URL = import.meta.env.VITE_DASHBOARD_URL || 'http://localhost:3000';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Form fields se email aur password lein
    const formData = {
      email: e.target.email.value,
      password: e.target.password.value,
    };

    try {
      // 2. Hardcoded localhost ki jagah API_URL use kiya
      const response = await axios.post(
        `${API_URL}/login`,
        formData,
        { withCredentials: true } // JWT Cookie save karne ke liye zaroori
      );

      if (response.data.success || response.status === 200) {
        // 3. Hardcoded localhost ki jagah DASHBOARD_URL use kiya
        window.location.href = DASHBOARD_URL;
      }
    } catch (err) {
      // Backend se aaya error message (e.g., "Invalid email or password") dikhayein
      setError(
        err.response?.data?.message || 'Login failed. Please check your credentials.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5 my-5">
      <div className="row align-items-center justify-content-center">
        
        {/* Left Side: Illustration (Same as SignUp for consistent Zerodha UI) */}
        <div className="col-md-6 text-center mb-4 mb-md-0">
          <img
            src="https://zerodha.com/static/images/account_open.png"
            alt="Login Illustration"
            className="img-fluid"
            style={{ maxHeight: '350px' }}
          />
          <h3 className="text-muted mt-4 fs-4 fw-normal">
            Welcome back to Kite
          </h3>
        </div>

        {/* Right Side: Login Form */}
        <div className="col-md-5 col-lg-4">
          <div className="card border-0 shadow-sm p-4 rounded-4" style={{ backgroundColor: '#ffffff' }}>
            <h2 className="fs-3 fw-bold text-dark mb-1">Login</h2>
            <p className="text-muted small mb-4">Sign in to access your trading dashboard</p>

            {/* Error Alert Box */}
            {error && (
              <div className="alert alert-danger py-2 small" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              
              {/* Email Field */}
              <div className="mb-3">
                <label className="form-label text-secondary small fw-medium">Email Address</label>
                <div className="input-group">
                  <span className="input-group-text bg-light text-muted border-end-0">
                    <i className="bi bi-envelope"></i>
                  </span>
                  <input
                    type="email"
                    className="form-control bg-light border-start-0 ps-0"
                    placeholder="name@example.com"
                    name="email"
                    required
                  />
                </div>
              </div>

              {/* Password Field */}
              <div className="mb-4">
                <label className="form-label text-secondary small fw-medium">Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-light text-muted border-end-0">
                    <i className="bi bi-lock"></i>
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-control bg-light border-start-0 border-end-0 ps-0"
                    placeholder="Enter password"
                    name="password"
                    required
                  />
                  <button
                    type="button"
                    className="input-group-text bg-light text-muted border-start-0"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{ cursor: 'pointer' }}
                  >
                    <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-100 py-2 fw-semibold mb-3"
                style={{ backgroundColor: '#387ed1', borderColor: '#387ed1' }}
              >
                {loading ? 'Logging in...' : 'Login'}
              </button>

              {/* Signup Redirect Link (Matches your /signUp route case) */}
              <div className="text-center mt-3">
                <p className="text-muted small mb-0">
                  Don't have an account?{' '}
                  <a href="/signUp" className="text-decoration-none fw-semibold" style={{ color: '#387ed1' }}>
                    Sign Up
                  </a>
                </p>
              </div>

            </form>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Login;