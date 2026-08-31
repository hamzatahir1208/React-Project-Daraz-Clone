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
  const [errors, setErrors] = useState({ account: '', password: '', form: '' });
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
      setErrors({ account: '', password: '', form: '' });
      onClose();
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name] || errors.form) {
      setErrors((prev) => ({ ...prev, [name]: '', form: '' }));
    }
  };

  const validatePasswordForm = () => {
    const newErrors = {};
    const account = (formData.account || '').trim();
    const password = formData.password || '';

    if (!account) {
      newErrors.account = 'Please enter your Phone or Email.';
    } else if (account.includes('@')) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(account)) {
        newErrors.account = 'Please enter a valid email address.';
      }
    }

    if (!password) {
      newErrors.password = 'Please enter your password.';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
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
    const phone = (formData.phone || '').trim();
    if (!phone) {
      setErrors({ account: 'Please enter your phone number.' });
      return;
    }
    try {
      setIsSubmitting(true);
      await login(phone, 'phone-login');
      handleClose();
    } catch (err) {
      setErrors((prev) => ({ ...prev, form: err.message || 'Login failed. Please try again.' }));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleContainerClick = (e) => e.stopPropagation();
  const selectPasswordTab = () => {
    setActiveTab(MODAL_TABS.PASSWORD);
    setErrors({ account: '', password: '', form: '' });
  };
  const selectPhoneTab = () => {
    setActiveTab(MODAL_TABS.PHONE);
    setErrors({ account: '', password: '', form: '' });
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
                  placeholder="Please enter your Phone or Email"
                  value={formData.account}
                  onChange={handleChange}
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
                  className="login-field-input login-phone-input"
                  placeholder="Please enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>{errors.account && (
                  <div className="login-field-error">{errors.account}</div>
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
