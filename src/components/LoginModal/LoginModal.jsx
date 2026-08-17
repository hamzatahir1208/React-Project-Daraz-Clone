import React, { useState } from 'react';
import './LoginModal.css';

export default function LoginModal({ isOpen, onClose, initialMode = 'login' }) {
  const [mode, setMode] = useState(initialMode); // 'login' or 'register'
  const [formData, setFormData] = useState({
    account: '',
    password: '',
    fullName: '',
    smsCode: '',
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`${mode === 'login' ? 'Login' : 'Sign Up'} attempted with: ${formData.account}`);
    onClose();
  };

  return (
    <div className="login-modal-overlay" onClick={onClose}>
      <div className="login-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button type="button" className="login-modal-close-btn" onClick={onClose} aria-label="Close">
          ✕
        </button>

        {/* Modal Header */}
        <div className="login-modal-header">
          <h2 className="login-modal-title">
            {mode === 'login' ? 'Welcome to Daraz! Please login.' : 'Create your Daraz Account'}
          </h2>
          <div className="login-modal-switch-text">
            {mode === 'login' ? (
              <>
                New member?{' '}
                <span className="login-modal-switch-link" onClick={() => setMode('register')}>
                  Register here.
                </span>
              </>
            ) : (
              <>
                Already registered?{' '}
                <span className="login-modal-switch-link" onClick={() => setMode('login')}>
                  Login here.
                </span>
              </>
            )}
          </div>
        </div>

        {/* Modal Body */}
        <div className="login-modal-body">
          <div className="row g-0">
            {/* Left Column: Form inputs */}
            <div className="col-md-7 pe-md-4">
              <form onSubmit={handleSubmit}>
                {mode === 'register' && (
                  <div className="login-field-group">
                    <label className="login-field-label">Full Name*</label>
                    <input
                      type="text"
                      name="fullName"
                      className="login-field-input"
                      placeholder="Enter your first and last name"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                    />
                  </div>
                )}

                <div className="login-field-group">
                  <label className="login-field-label">Phone Number or Email*</label>
                  <input
                    type="text"
                    name="account"
                    className="login-field-input"
                    placeholder="Please enter your Phone Number or Email"
                    value={formData.account}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="login-field-group">
                  <label className="login-field-label">Password*</label>
                  <input
                    type="password"
                    name="password"
                    className="login-field-input"
                    placeholder="Please enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                  />
                  {mode === 'login' && (
                    <a href="#forgot" className="login-forgot-link" onClick={(e) => e.preventDefault()}>
                      Forgot Password?
                    </a>
                  )}
                </div>

                <button type="submit" className="login-submit-btn">
                  {mode === 'login' ? 'LOGIN' : 'SIGN UP'}
                </button>
              </form>
            </div>

            {/* Right Column: Social Login Options */}
            <div className="col-md-5 login-social-column mt-4 mt-md-0">
              <span className="login-social-title">Or login with</span>

              <button type="button" className="login-social-btn login-social-facebook">
                <span>f</span> Facebook
              </button>

              <button type="button" className="login-social-btn login-social-google">
                <span>G</span> Google
              </button>

              <button type="button" className="login-sms-quick-btn mt-2">
                Login with SMS
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
