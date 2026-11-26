const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

/**
 * Validates signup form values and returns an errors object keyed by field name.
 */
export const validateSignupForm = ({ name, email, password, confirmPassword }) => {
  const errors = {};

  if (!name || name.trim().length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  }

  if (!email || !EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!password || password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  if (confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
};

/**
 * Validates login form values and returns an errors object keyed by field name.
 */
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

/**
 * Validates add/edit job application form fields.
 */
export const validateApplicationForm = (formData) => {
  const errors = {};

  if (!formData.company || !formData.company.trim()) {
    errors.company = 'Company name is required.';
  }

  if (!formData.role || !formData.role.trim()) {
    errors.role = 'Job role is required.';
  }

  if (!formData.status || !APPLICATION_STATUSES.includes(formData.status)) {
    errors.status = 'Please choose a valid application status.';
  }

  if (!formData.appliedDate) {
    errors.appliedDate = 'Applied date is required.';
  }

  if (formData.jobUrl && formData.jobUrl.trim()) {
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

/**
 * Formats an ISO date string into a readable format like "Nov 26, 2026".
 */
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

/**
 * Converts an ISO date string to YYYY-MM-DD for HTML date inputs.
 */
export const toDateInputValue = (dateString) => {
  if (!dateString) {
    return new Date().toISOString().split('T')[0];
  }
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) {
    return new Date().toISOString().split('T')[0];
  }
  return date.toISOString().split('T')[0];
};
