import { useEffect, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import useAuth from '../hooks/useAuth';
import { validateLoginForm } from '../utils/validators';
import { getApiErrorMessage } from '../services/api';
import logoMark from '../assets/images/logo-mark.svg';

const Login = () => {
  const { login, isAuthenticated, loading, sessionNotice, clearSessionNotice } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const redirectTo = location.state?.from?.pathname || '/dashboard';

  useEffect(() => {
    return () => {
      clearSessionNotice();
    };
  }, [clearSessionNotice]);

  if (!loading && isAuthenticated) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (apiError) {
      setApiError('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateLoginForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setApiError('');
    try {
      await login({
        email: formData.email.trim(),
        password: formData.password,
      });
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setApiError(getApiErrorMessage(error, 'Unable to sign in. Please check your credentials.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-shell">
      <section className="auth-showcase">
        <div className="auth-showcase-inner">
          <div className="auth-brand">
            <img src={logoMark} alt="CareerTrack Logo" className="brand-logo" />
            <span className="auth-brand-text">CareerTrack</span>
          </div>

          <h1 className="auth-hero-title">
            Manage your entire job search with clarity and momentum.
          </h1>
          <p className="auth-hero-subtitle">
            Replace messy spreadsheets with a focused pipeline designed for serious job seekers.
          </p>

          <ul className="auth-feature-list">
            <li>
              <CheckCircle2 size={18} />
              <span>Real-time application status & interview stage tracking</span>
            </li>
            <li>
              <CheckCircle2 size={18} />
              <span>Instant search, status filters, and date sorting</span>
            </li>
            <li>
              <CheckCircle2 size={18} />
              <span>Private, encrypted workspace backed by MongoDB & JWT</span>
            </li>
          </ul>

          <div className="auth-security-badge">
            <ShieldCheck size={18} />
            <span>Protected with bcrypt password hashing & JWT sessions</span>
          </div>
        </div>
      </section>

      <section className="auth-panel">
        <div className="auth-card">
          <div className="auth-card-header">
            <div className="auth-mobile-brand">
              <img src={logoMark} alt="CareerTrack Logo" className="brand-logo-sm" />
              <span>CareerTrack</span>
            </div>
            <h2>Welcome back</h2>
            <p>Sign in to access your job application dashboard.</p>
          </div>

          {sessionNotice && (
            <div className="alert alert-warning" role="alert">
              <AlertCircle size={18} />
              <span>{sessionNotice}</span>
            </div>
          )}

          {apiError && (
            <div className="alert alert-error" role="alert">
              <AlertCircle size={18} />
              <span>{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-with-icon">
                <Mail size={17} className="input-icon" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'input-error' : ''}
                />
              </div>
              {errors.email && <p className="field-error">{errors.email}</p>}
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-with-icon">
                <Lock size={17} className="input-icon" />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  className={errors.password ? 'input-error' : ''}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
              {errors.password && <p className="field-error">{errors.password}</p>}
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={submitting}
            >
              {submitting ? 'Signing in...' : 'Sign In'}
              {!submitting && <ArrowRight size={17} />}
            </button>
          </form>

          <p className="auth-footer-text">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="auth-link">
              Create a free account
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
};

export default Login;
