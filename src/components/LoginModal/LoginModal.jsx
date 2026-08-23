import React, { useState } from 'react';
import './LoginModal.css';

export default function LoginModal({ isOpen = true, onClose = () => { }, initialTab = 'password' }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [isClosing, setIsClosing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    account: '',
    password: '',
    phone: '',
    countryCode: '🇵🇰+92',
  });

  if (!isOpen) return null;

  const handleClose = () => {
    setIsClosing(true);
  };

  const handleAnimationEnd = (e) => {
    if (e.target !== e.currentTarget) return;
    if (isClosing) {
      setIsClosing(false);
      onClose();
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    alert(`Login attempted with: ${formData.account}`);
    handleClose();
  };

  const handlePhoneSubmit = (e) => {
    e.preventDefault();
    alert(`Code sent via WhatsApp to: ${formData.countryCode} ${formData.phone}`);
    handleClose();
  };

  return (
    <div
      className={`login-modal-overlay ${isClosing ? 'closing' : ''}`}
      onClick={handleClose}
    >
      <div
        className={`login-modal-container ${isClosing ? 'closing' : ''}`}
        onClick={(e) => e.stopPropagation()}
        onAnimationEnd={handleAnimationEnd}
      >
        {/* Close Button */}
        <button
          type="button"
          className="login-modal-close-btn"
          onClick={handleClose}
          aria-label="Close"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        {/* Tabs Header */}
        <div className="login-modal-tabs">
          <button
            type="button"
            className={`login-tab ${activeTab === 'password' ? 'active' : ''}`}
            onClick={() => setActiveTab('password')}
          >
            Password
          </button>
          <span className="login-tab-divider" />
          <button
            type="button"
            className={`login-tab ${activeTab === 'phone' ? 'active' : ''}`}
            onClick={() => setActiveTab('phone')}
          >
            Phone Number
          </button>
        </div>

        {/* Form Body */}
        <div className="login-modal-body">
          {activeTab === 'password' ? (
            <form className="login-form-password" onSubmit={handlePasswordSubmit}>
              <div className="login-field-group">
                <input
                  type="text"
                  name="account"
                  className="login-field-input"
                  placeholder="Please enter your Phone or Email"
                  value={formData.account}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="login-field-group login-password-group">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  className="login-field-input login-field-input-password"
                  placeholder="Please enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Toggle password visibility"
                >
                  <img
                    src={showPassword ? '/icons/eye.svg' : '/icons/eye-close.svg'}
                    alt="Toggle password visibility"
                    className="pass-icon"
                  />
                </button>
              </div>

              <div className="login-forgot-wrap">
                <a
                  href="#forgot"
                  className="login-forgot-link"
                  onClick={(e) => e.preventDefault()}
                >
                  Forgot password?
                </a>
              </div>

              <button type="submit" className="login-submit-btn">
                LOGIN
              </button>

              <p className="login-signup-text">
                Don't have an account?
                <a href="#signup" className="login-signup-link" onClick={(e) => e.preventDefault()}>
                  Sign up
                </a>
              </p>
              {activeTab === 'password' ? (
                <div className="login-divider-text ">Or, login with</div>
              ) : (
                <div className=" phone-divider-text">Or, login with</div>
              )}

              <div className="login-social-row">
                <button type="button" className="login-social-item">
                  <img src="/icons/google.svg" alt="Google" className="social-icon" />
                  <span>Google</span>
                </button>
                <button type="button" className="login-social-item">
                  <img src="/icons/facebook.svg" alt="Facebook" className="social-icon" />
                  <span>Facebook</span>
                </button>
              </div>
            </form>
          ) : (
            <form className="login-form-phone" onSubmit={handlePhoneSubmit}>
              <div className="login-phone-row">
                <div className="login-country-code">🇵🇰 +92</div>
                <input
                  type="tel"
                  name="phone"
                  className="login-field-input login-phone-input"
                  placeholder="Please enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="login-whatsapp-btn">
                <img
                  className="w-icon"
                  src="https://lzd-img-global.slatic.net/g/tps/imgextra/i2/O1CN01a3DUz31SqzLbTfmQ2_!!6000000002299-2-tps-54-54.png"
                  alt="WhatsApp"
                />
                <span>Send code via Whatsapp</span>
              </button>

              <p className="login-signup-text">
                Don't have an account?
                <a href="#signup" className="login-signup-link" onClick={(e) => e.preventDefault()}>
                  Sign up
                </a>
              </p>

              <div className="login-divider-text">Or, login with</div>

              <div className="login-social-row">
                <button type="button" className="login-social-item">
                  <img src="/icons/google.svg" alt="Google" className="social-icon" />
                  <span>Google</span>
                </button>
                <button type="button" className="login-social-item">
                  <img src="/icons/facebook.svg" alt="Facebook" className="social-icon" />
                  <span>Facebook</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

