const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STRONG_PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;

export const getPasswordChecks = (password = '') => [
  { key: 'length', label: 'At least 8 characters', met: password.length >= 8 },
  { key: 'upper', label: 'Uppercase letter (A-Z)', met: /[A-Z]/.test(password) },
  { key: 'lower', label: 'Lowercase letter (a-z)', met: /[a-z]/.test(password) },
  { key: 'number', label: 'Number (0-9)', met: /\d/.test(password) },
  { key: 'symbol', label: 'Symbol (e.g. @ # ! $)', met: /[^A-Za-z0-9\s]/.test(password) },
];

export const APPLICATION_STATUSES = [
  'Applied',
  'Interview',
  'Selected',
  'Rejected',
  'Offer Received',
];

export const JOB_TYPES = [
  'Full-time',
  'Part-time',
  'Internship',
  'Contract',
  'Remote',
  'Hybrid',
];

export const validateSignupForm = ({ name, email, password, confirmPassword }) => {
  const errors = {};

  if (!name || name.trim().length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  }

  if (!email || !EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!password || !STRONG_PASSWORD_REGEX.test(password)) {
    errors.password =
      'Password must be at least 8 characters and include uppercase, lowercase, a number, and a symbol.';
  }

  if (confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
};

export const validateLoginForm = ({ email, password }) => {
  const errors = {};

  if (!email || !EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  }

  return errors;
};

export const validateApplicationForm = (formData) => {
  const errors = {};

  if (!formData.company?.trim()) {
    errors.company = 'Company name is required.';
  }

  if (!formData.role?.trim()) {
    errors.role = 'Job role is required.';
  }

  if (!formData.status || !APPLICATION_STATUSES.includes(formData.status)) {
    errors.status = 'Please choose a valid application status.';
  }

  if (!formData.appliedDate) {
    errors.appliedDate = 'Applied date is required.';
  }

  if (formData.jobUrl?.trim()) {
    try {
      const url = new URL(formData.jobUrl.trim());
      if (url.protocol !== 'http:' && url.protocol !== 'https:') {
        errors.jobUrl = 'URL must start with http:// or https://';
      }
    } catch {
      errors.jobUrl = 'Please enter a valid URL (e.g., https://company.com/jobs/123).';
    }
  }

  return errors;
};

export const formatDate = (dateString) => {
  if (!dateString) return '—';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const toDateInputValue = (dateString) => {
  const date = dateString ? new Date(dateString) : new Date();
  if (Number.isNaN(date.getTime())) {
    return new Date().toISOString().split('T')[0];
  }
  return date.toISOString().split('T')[0];
};
