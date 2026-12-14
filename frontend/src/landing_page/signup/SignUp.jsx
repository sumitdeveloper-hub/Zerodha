import React, { useState } from 'react';
import axios from 'axios'; // fetch ki jagah axios use kiya hai cleaner error handling ke liye
// If using react-router-dom, uncomment the line below:
// import { Link } from 'react-router-dom';

function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  
  // 1. Naye states add kiye: error dikhane aur loading button handle karne ke liye
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // .env file se URLs lein (with localhost fallback)
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3002';
  const DASHBOARD_URL = import.meta.env.VITE_DASHBOARD_URL || 'http://localhost:3000';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Gather form data from event target fields
    const formData = {
      username: e.target.username.value,
      email: e.target.email.value,
      password: e.target.password.value,
    };

    try {
      // 2. axios.post use kiya withCredentials: true ke saath (dynamic API_URL par)
      const response = await axios.post(
        `${API_URL}/signup`,
        formData,
        { withCredentials: true }
      );

      // 3. Signup successful hote hi seedha Dashboard URL par redirect karein
      if (response.status === 200 || response.status === 201 || response.data.success) {
        window.location.href = DASHBOARD_URL;
      }
    } catch (err) {
      // 4. Backend se aaya error message (e.g., "Email already exists") UI par dikhayein
      setError(
        err.response?.data?.message || 'Signup failed. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5 my-5">
      <div className="row align-items-center justify-content-center">
        
        {/* Left Side: Illustration */}
        <div className="col-md-6 text-center mb-4 mb-md-0">
          <img
            src="https://zerodha.com/static/images/account_open.png"
            alt="Signup Illustration"
            className="img-fluid"
            style={{ maxHeight: '350px' }}
          />
          <h3 className="text-muted mt-4 fs-4 fw-normal">
            Signup now or track your application
          </h3>
        </div>

        {/* Right Side: Signup Form */}
        <div className="col-md-5 col-lg-4">
          <div className="card border-0 shadow-sm p-4 rounded-4" style={{ backgroundColor: '#ffffff' }}>
            <h2 className="fs-3 fw-bold text-dark mb-1">Create Account</h2>
            <p className="text-muted small mb-4">Sign up to get started with your account</p>

            {/* Error Alert Box: Agar backend se koi error aaya toh yahan dikhega */}
            {error && (
              <div className="alert alert-danger py-2 small" role="alert">
                {error}
              </div>
            )}

            {/* Form submit handled via onSubmit React listener */}
            <form onSubmit={handleSubmit}>
              
              {/* Username Field */}
              <div className="mb-3">
                <label className="form-label text-secondary small fw-medium">Username</label>
                <div className="input-group">
                  <span className="input-group-text bg-light text-muted border-end-0">
                    <i className="bi bi-person"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control bg-light border-start-0 ps-0"
                    placeholder="Enter username"
                    name="username"
                    required
                  />
                </div>
              </div>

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
                    placeholder="Create password"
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

              {/* Submit Button with Loading State */}
              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary w-100 py-2 fw-semibold mb-3"
                style={{ backgroundColor: '#387ed1', borderColor: '#387ed1' }}
              >
                {loading ? 'Creating Account...' : 'Sign Up'}
              </button>

              {/* Login Redirect Section */}
              <div className="text-center mt-3">
                <p className="text-muted small mb-0">
                  Already have an account?{' '}
                  <a href="/login" className="text-decoration-none fw-semibold" style={{ color: '#387ed1' }}>
                    Log in
                  </a>
                </p>
              </div>

              <p className="text-muted text-center small mt-3 mb-0" style={{ fontSize: '0.75rem' }}>
                By signing up, you agree to our <a href="#" className="text-decoration-none">Terms</a> & <a href="#" className="text-decoration-none">Privacy Policy</a>.
              </p>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}

export default SignUp;