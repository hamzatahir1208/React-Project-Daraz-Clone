import { useState } from 'react';
import { CONTENT, EXTERNAL_URLS } from '../../constants';
import { closeIcon, eyeIcon, eyeCloseIcon, googleIcon, facebookIcon } from '../../assets/icons';
import { useAuth } from '../../context';
import './LoginModal.css';

const MODAL_TABS = {
  PASSWORD: 'password',
  PHONE: 'phone',
};

export default function LoginModal({ isLoginModalOpen = false, onClose = () => { }, initialTab = MODAL_TABS.PASSWORD }) {
  const { login } = useAuth();
  const [activeTab, setActiveTab] = useState(initialTab);
  const [isClosing, setIsClosing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({ account: '', password: '', phone: '', form: '' });
  const [formData, setFormData] = useState({
    account: '',
    password: '',
    phone: '',
    countryCode: CONTENT.DEFAULT_COUNTRY_CODE,
  });

  if (!isLoginModalOpen) return null;

  const handleClose = () => {
    setIsClosing(true);
  };

  const handleAnimationEnd = (e) => {
    if (e.target !== e.currentTarget) return;
    if (isClosing) {
      setIsClosing(false);
      setErrors({ account: '', password: '', phone: '', form: '' });
      onClose();
    }
  };

  const validateField = (name, value) => {
    let error = '';
    const trimmed = (value || '').trim();
    if (name === 'account') {
      if (!trimmed) {
        error = 'Please enter your Email.';
      } else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmed)) {
          error = 'Please enter a valid email address.';
        }
      }
    } else if (name === 'password') {
      if (!value) {
        error = 'Please enter your password.';
      } else if (value.length < 6) {
        error = 'Password must be at least 6 characters.';
      }
    } else if (name === 'phone') {
      if (!trimmed) {
        error = 'Please enter your phone number.';
      }
    }
    return error;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name] || errors.form) {
      setErrors((prev) => ({ ...prev, [name]: '', form: '' }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const validatePasswordForm = () => {
    const accountError = validateField('account', formData.account);
    const passwordError = validateField('password', formData.password);
    
    setErrors(prev => ({ ...prev, account: accountError, password: passwordError }));
    return !accountError && !passwordError;
  };

  const validatePhoneForm = () => {
    const phoneError = validateField('phone', formData.phone);
    setErrors(prev => ({ ...prev, phone: phoneError }));
    return !phoneError;
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!validatePasswordForm()) return;

    try {
      setIsSubmitting(true);
      await login(formData.account, formData.password);
      handleClose();
    } catch (err) {
      setErrors((prev) => ({ ...prev, form: err.message || 'Login failed. Please try again.' }));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePhoneSubmit = async (e) => {
    e.preventDefault();
    // Do nothing for phone number for now as per instructions
    return;
  };

  const handleContainerClick = (e) => e.stopPropagation();
  const selectPasswordTab = () => {
    setActiveTab(MODAL_TABS.PASSWORD);
    setErrors({ account: '', password: '', phone: '', form: '' });
  };
  const selectPhoneTab = () => {
    setActiveTab(MODAL_TABS.PHONE);
    setErrors({ account: '', password: '', phone: '', form: '' });
  };
  const togglePasswordVisibility = () => setShowPassword((prev) => !prev);
  const preventDefaultAction = (e) => e.preventDefault();

  return (
    <div
      className={`login-modal-overlay ${isClosing ? 'closing' : ''}`}
    >
      <div
        className={`login-modal-container ${isClosing ? 'closing' : ''}`}
        onClick={handleContainerClick}
        onAnimationEnd={handleAnimationEnd}
      >
        <button
          type="button"
          className="login-modal-close-btn"
          onClick={handleClose}
          aria-label="Close"
        >
          <img src={closeIcon} alt="Close" />
        </button>

        <div className="login-modal-region login-modal-region-header">
          <div className="login-modal-tabs">
            <button
              type="button"
              className={`login-tab ${activeTab === MODAL_TABS.PASSWORD ? 'active' : ''}`}
              onClick={selectPasswordTab}
            >
              Password
            </button>
            <span className="login-tab-divider" />
            <button
              type="button"
              className={`login-tab ${activeTab === MODAL_TABS.PHONE ? 'active' : ''}`}
              onClick={selectPhoneTab}
            >
              Phone Number
            </button>
          </div>
        </div>

        <div className="login-modal-region login-modal-region-body">
          {activeTab === MODAL_TABS.PASSWORD ? (
            <form className="login-form-password" onSubmit={handlePasswordSubmit} noValidate>
              <div className="login-field-group">
                <input
                  type="text"
                  name="account"
                  className={`login-field-input ${errors.account ? 'has-error' : ''}`}
                  placeholder="Please enter your Email"
                  value={formData.account}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isSubmitting}
                />
                {errors.account && (
                  <div className="login-field-error">{errors.account}</div>
                )}
              </div>

              <div className="login-field-group login-password-group">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  className={`login-field-input login-field-input-password ${errors.password ? 'has-error' : ''}`}
                  placeholder="Please enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isSubmitting}
                />
                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={togglePasswordVisibility}
                  aria-label="Toggle password visibility"
                >
                  <img
                    src={showPassword ? eyeIcon : eyeCloseIcon}
                    alt="Toggle password visibility"
                    className="pass-icon"
                  />
                </button>
                {errors.password && (
                  <div className="login-field-error">{errors.password}</div>
                )}
              </div>

              {errors.form && (
                <div className="login-field-error login-form-error">{errors.form}</div>
              )}

              <div className="login-forgot-wrap">
                <a
                  href="#forgot"
                  className="login-forgot-link"
                  onClick={preventDefaultAction}
                >
                  Forgot password?
                </a>
              </div>

              <button type="submit" className="login-submit-btn" disabled={isSubmitting}>
                {isSubmitting ? 'LOGGING IN...' : 'LOGIN'}
              </button>
              <p className="login-signup-text">
                Don't have an account?
                <a href="#signup" className="login-signup-link" onClick={preventDefaultAction}>
                  Sign up
                </a>
              </p>
            </form>
          ) : (
            <form className="login-form-phone" onSubmit={handlePhoneSubmit}>
              <div className="login-phone-row">
                <div className="login-country-code">{CONTENT.DEFAULT_COUNTRY_CODE_DISPLAY}</div>
                <input
                  type="tel"
                  name="phone"
                  className={`login-field-input login-phone-input ${errors.phone ? 'has-error' : ''}`}
                  placeholder="Please enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  required
                />
              </div>
              {errors.phone && (
                <div className="login-field-error">{errors.phone}</div>
              )}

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
                <a href="#signup" className="login-signup-link" onClick={preventDefaultAction}>
                  Sign up
                </a>
              </p>
            </form>
          )}
        </div>

        <div className="login-modal-region login-modal-region-footer">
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
        </div>
      </div>
    </div>
  );
}
