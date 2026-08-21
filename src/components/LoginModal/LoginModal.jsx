import React, { useState } from 'react';
import './LoginModal.css';

// const GoogleIcon = () => (

// );

// const FacebookIcon = () => (

// );

const WhatsappIcon = () => (
  <img src="https://lzd-img-global.slatic.net/g/tps/imgextra/i2/O1CN01a3DUz31SqzLbTfmQ2_!!6000000002299-2-tps-54-54.png" alt="" />
);

export default function LoginModal({ isOpen = true, onClose = () => { }, initialTab = 'password' }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [isClosing, setIsClosing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    account: '',
    password: '',
    phone: '',
    countryCode: 'PK +92',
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
    <div className="login-modal-overlay">
      <div
        className={`login-modal-container ${isClosing ? 'closing' : ''}`}
        onClick={(e) => e.stopPropagation()}
        onAnimationEnd={handleAnimationEnd} >
        <div className="login-modal-tabs">
          <div
            className={`login-tab ${activeTab === 'password' ? 'active' : ''}`}
            onClick={() => setActiveTab('password')}
          >
            Password
          </div>
          <div className="login-tab-divider">|</div>
          <div
            className={`login-tab ${activeTab === 'phone' ? 'active' : ''}`}
            onClick={() => setActiveTab('phone')}
          >
            Phone Number
          </div>
          <a
            type="button"
            className="login-modal-close-btn"
            onClick={handleClose}
            aria-label="Close"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 36 36" width="100%" height="100%" style={{ display: 'block' }}><path d="M28 8 8 28M8 8l20 20"></path></svg>
          </a>
        </div>

        {/* Body */}
        <div className="login-modal-body">
          {activeTab === 'password' ? (
            <form className='login-form' onSubmit={handlePasswordSubmit}>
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
                  className="login-field-input pb-input"
                  placeholder="Please enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="login-password-toggle "
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? (
                    <div className="pass-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 36 36" width="100%" height="100%" style={{ display: 'block' }}><circle cx="18" cy="17.5" r="4" data-spm-anchor-id="a2a0e.pdp_revamp.0.i12.d7f056bejG1qxW"></circle><path d="M3.284 18.47a1.77 1.77 0 0 1 0-1.94c3.167-4.84 8.573-8.03 14.711-8.03s11.545 3.19 14.711 8.03a1.77 1.77 0 0 1 0 1.94c-3.166 4.84-8.573 8.03-14.71 8.03-6.139 0-11.545-3.19-14.712-8.03"></path>
                      </svg>
                    </div>
                  ) : (
                    <div className="pass-icon">

                      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 36 36" width="100%" height="100%" style={{ display: 'block' }}>
                        <path d="M32.711 11c-3.166 4.841-8.573 8.03-14.71 8.03-6.139 0-11.546-3.189-14.712-8.03M9.79 17.5l-3 5m8.5-3-1 5.5m12.5-7.5 3 5m-8.5-3 1 5.5"></path></svg>
                    </div>
                  )}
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
                Login
              </button>

              <p className="login-signup-text">
                Don't have an account?
                <a href="#signup" className="login-signup-link" onClick={(e) => e.preventDefault()}>
                  Sign up
                </a>
              </p>

              <div className={activeTab === 'password'
                ? 'login-divider-text-pass'
                : 'login-divider-text-phn'
              }>Or, login with</div>

              <div className="login-social-row">
                <button type="button" className="login-social-item">
                  <img src='/icons/google.svg' /> Google
                </button>
                <button type="button" className="login-social-item">
                  <img src='/icons/facebook.svg' /> Facebook
                </button>
              </div>
            </form>
          ) : (
            <form className='form-phone' onSubmit={handlePhoneSubmit}>
              <div className="login-phone-row">
                <div className="login-country-code">🇵🇰+92</div>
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
                <div >
                  <img className="w-icon" src="https://lzd-img-global.slatic.net/g/tps/imgextra/i2/O1CN01a3DUz31SqzLbTfmQ2_!!6000000002299-2-tps-54-54.png" alt="" />

                </div>

                Send code via Whatsapp
              </button>

              <p className="login-signup-text">
                Don't have an account?
                <a href="#signup" className="login-signup-link" onClick={(e) => e.preventDefault()}>
                  Sign up
                </a>
              </p>

              <div className={activeTab === 'password'
                ? 'login-divider-text-pass'
                : 'login-divider-text-phn'
              }>Or, login with</div>

              <div className="login-social-row">
                <button type="button" className="login-social-item">
                  <img src='/icons/google.svg' />
                  <span>Google</span>
                </button>
                <button type="button" className="login-social-item">
                  <img src='/icons/facebook.svg' />
                  Facebook
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
