import mongoose from 'mongoose';
import { APPLICATION_STATUSES, JOB_TYPES } from '../models/Application.js';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates HTTP URL strings when a job posting URL is provided.
 */
const isValidHttpUrl = (value) => {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
};

/**
 * Validates user signup payload.
 */
export const validateSignupInput = (req, res, next) => {
  const { name, email, password, confirmPassword } = req.body || {};

  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return res.status(400).json({
      success: false,
      message: 'Full name is required and must be at least 2 characters.',
    });
  }

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.',
    });
  }

  if (!password || typeof password !== 'string' || password.length < 6) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 6 characters long.',
    });
  }

  if (confirmPassword !== undefined && password !== confirmPassword) {
    return res.status(400).json({
      success: false,
      message: 'Passwords do not match.',
    });
  }

  return next();
};

/**
 * Validates user login payload.
 */
export const validateLoginInput = (req, res, next) => {
  const { email, password } = req.body || {};

  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    return res.status(400).json({
      success: false,
      message: 'Please provide a valid email address.',
    });
  }

  if (!password || typeof password !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Password is required.',
    });
  }

  return next();
};

/**
 * Validates MongoDB ObjectId parameters in routes like /api/applications/:id.
 */
export const validateObjectId = (req, res, next) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid application ID format.',
    });
  }
  return next();
};

/**
 * Validates job application create and update payloads.
 */
export const validateApplicationInput = (req, res, next) => {
  const {
    company,
    role,
    status,
    appliedDate,
    jobType,
    jobUrl,
  } = req.body || {};

  const isCreate = req.method === 'POST';

  if (isCreate || company !== undefined) {
    if (!company || typeof company !== 'string' || !company.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Company name is required.',
      });
    }
  }

  if (isCreate || role !== undefined) {
    if (!role || typeof role !== 'string' || !role.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Job role is required.',
      });
    }
  }

  if (status !== undefined && !APPLICATION_STATUSES.includes(status)) {
    return res.status(400).json({
      success: false,
      message: `Invalid status. Allowed values: ${APPLICATION_STATUSES.join(', ')}.`,
    });
  }

  if (jobType !== undefined && !JOB_TYPES.includes(jobType)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid job type selected.',
    });
  }

  if (appliedDate !== undefined && appliedDate !== '') {
    const parsedDate = new Date(appliedDate);
    if (Number.isNaN(parsedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: 'Applied date must be a valid date.',
      });
    }
  }

  if (jobUrl !== undefined && typeof jobUrl === 'string' && jobUrl.trim() !== '') {
    if (!isValidHttpUrl(jobUrl.trim())) {
      return res.status(400).json({
        success: false,
        message: 'Job posting URL must start with http:// or https://.',
      });
    }
  }

  return next();
};
