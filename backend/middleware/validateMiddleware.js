import mongoose from 'mongoose';
import { APPLICATION_STATUSES, JOB_TYPES } from '../models/Application.js';
import { AppError } from './errorMiddleware.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const STRONG_PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,}$/;

const validationError = (next, message) => next(new AppError(message, 400));

const isValidHttpUrl = (value) => {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

export const validateSignupInput = (req, res, next) => {
  const { name, email, password, confirmPassword } = req.body || {};

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return validationError(next, 'Full name is required and must be at least 2 characters.');
  }

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    return validationError(next, 'Please provide a valid email address.');
  }

  if (!password || typeof password !== 'string' || !STRONG_PASSWORD_REGEX.test(password)) {
    return validationError(
      next,
      'Password must be at least 8 characters and include uppercase, lowercase, a number, and a symbol.'
    );
  }

  if (confirmPassword !== undefined && password !== confirmPassword) {
    return validationError(next, 'Passwords do not match.');
  }

  return next();
};

export const validateLoginInput = (req, res, next) => {
  const { email, password } = req.body || {};

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    return validationError(next, 'Please provide a valid email address.');
  }

  if (!password || typeof password !== 'string') {
    return validationError(next, 'Password is required.');
  }

  return next();
};

export const validateObjectId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return validationError(next, 'Invalid application ID format.');
  }
  return next();
};

export const validateApplicationInput = (req, res, next) => {
  const { company, role, status, appliedDate, jobType, jobUrl } = req.body || {};
  const isCreate = req.method === 'POST';

  if ((isCreate || company !== undefined) && (!company || typeof company !== 'string' || !company.trim())) {
    return validationError(next, 'Company name is required.');
  }

  if ((isCreate || role !== undefined) && (!role || typeof role !== 'string' || !role.trim())) {
    return validationError(next, 'Job role is required.');
  }

  if (status !== undefined && !APPLICATION_STATUSES.includes(status)) {
    return validationError(next, `Invalid status. Allowed values: ${APPLICATION_STATUSES.join(', ')}.`);
  }

  if (jobType !== undefined && !JOB_TYPES.includes(jobType)) {
    return validationError(next, 'Invalid job type selected.');
  }

  if (appliedDate !== undefined && appliedDate !== '') {
    if (Number.isNaN(new Date(appliedDate).getTime())) {
      return validationError(next, 'Applied date must be a valid date.');
    }
  }

  if (jobUrl !== undefined && typeof jobUrl === 'string' && jobUrl.trim() !== '') {
    if (!isValidHttpUrl(jobUrl.trim())) {
      return validationError(next, 'Job posting URL must start with http:// or https://.');
    }
  }

  return next();
};
