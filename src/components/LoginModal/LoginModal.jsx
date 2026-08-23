import React, { useState } from 'react';
import { MODAL_TABS, CONTENT, EXTERNAL_URLS } from '../../constants';
import { closeIcon, eyeIcon, eyeCloseIcon, googleIcon, facebookIcon } from '../../assets/icons';
import './LoginModal.css';

export default function LoginModal({ isOpen = true, onClose = () => { }, initialTab = MODAL_TABS.PASSWORD }) {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [isClosing, setIsClosing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    account: '',
    password: '',
    phone: '',
    countryCode: CONTENT.DEFAULT_COUNTRY_CODE,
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
          <img src={closeIcon} alt="Close" />
        </button>

        {/* Tabs Header */}
        <div className="login-modal-tabs">
          <button
            type="button"
            className={`login-tab ${activeTab === MODAL_TABS.PASSWORD ? 'active' : ''}`}
            onClick={() => setActiveTab(MODAL_TABS.PASSWORD)}
          >
            Password
          </button>
          <span className="login-tab-divider" />
          <button
            type="button"
            className={`login-tab ${activeTab === MODAL_TABS.PHONE ? 'active' : ''}`}
            onClick={() => setActiveTab(MODAL_TABS.PHONE)}
          >
            Phone Number
          </button>
        </div>

        {/* Form Body */}
        <div className="login-modal-body">
          {activeTab === MODAL_TABS.PASSWORD ? (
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
                    src={showPassword ? eyeIcon : eyeCloseIcon}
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
              {activeTab === MODAL_TABS.PASSWORD ? (
                <div className="login-divider-text ">Or, login with</div>
              ) : (
                <div className=" phone-divider-text">Or, login with</div>
              )}

              <div className="login-social-row">
                <button type="button" className="login-social-item">
                  <img src={googleIcon} alt="Google" className="social-icon" />
                  <span>Google</span>
                </button>
                <button type="button" className="login-social-item">
                  <img src={facebookIcon} alt="Facebook" className="social-icon" />
                  <span>Facebook</span>
                </button>
              </div>
            </form>
          ) : (
            <form className="login-form-phone" onSubmit={handlePhoneSubmit}>
              <div className="login-phone-row">
                <div className="login-country-code">{CONTENT.DEFAULT_COUNTRY_CODE_DISPLAY}</div>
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
                  src={EXTERNAL_URLS.LOGIN_WHATSAPP_ICON}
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
                  <img src={googleIcon} alt="Google" className="social-icon" />
                  <span>Google</span>
                </button>
                <button type="button" className="login-social-item">
                  <img src={facebookIcon} alt="Facebook" className="social-icon" />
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

