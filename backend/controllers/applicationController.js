import Application, { APPLICATION_STATUSES } from '../models/Application.js';

/**
 * Escapes special RegExp characters so user search queries are treated safely as literals.
 */
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Computes total and per-status application counts directly from MongoDB
 * for the authenticated user across all their records.
 */
const buildStatusSummary = async (userId) => {
  const counts = await Application.aggregate([
    { $match: { user: userId } },
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  const summary = {
    total: 0,
  };

  for (const status of APPLICATION_STATUSES) {
    summary[status] = 0;
  }

  for (const item of counts) {
    if (Object.prototype.hasOwnProperty.call(summary, item._id)) {
      summary[item._id] = item.count;
    }
    summary.total += item.count;
  }

  return summary;
};

/**
 * Picks only allowed application fields from request body.
 */
const pickApplicationFields = (body) => {
  const allowedFields = [
    'company',
    'role',
    'description',
    'status',
    'appliedDate',
    'location',
    'jobType',
    'salary',
    'notes',
    'jobUrl',
  ];

  const payload = {};
  for (const field of allowedFields) {
    if (body[field] !== undefined) {
      if (field === 'appliedDate') {
        payload.appliedDate = body.appliedDate ? new Date(body.appliedDate) : new Date();
      } else if (typeof body[field] === 'string') {
        payload[field] = body[field].trim();
      } else {
        payload[field] = body[field];
      }
    }
  }
  return payload;
};

/**
 * @desc    Get all job applications belonging to the logged-in user
 * @route   GET /api/applications
 * @access  Private
 */
export const getApplications = async (req, res, next) => {
  try {
    const { search, status, sort = 'newest' } = req.query;

    const filter = { user: req.user._id };

    if (search && typeof search === 'string' && search.trim() !== '') {
      const safeRegex = new RegExp(escapeRegex(search.trim()), 'i');
      filter.company = safeRegex;
    }

    if (status && status !== 'All' && APPLICATION_STATUSES.includes(status)) {
      filter.status = status;
    }

    const sortOption =
      sort === 'oldest'
        ? { appliedDate: 1, createdAt: 1 }
        : { appliedDate: -1, createdAt: -1 };

    const [applications, summary] = await Promise.all([
      Application.find(filter).sort(sortOption),
      buildStatusSummary(req.user._id),
    ]);

    return res.status(200).json({
      success: true,
      count: applications.length,
      summary,
      applications,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @desc    Get a single job application by ID (owner only)
 * @route   GET /api/applications/:id
 * @access  Private
 */
export const getApplicationById = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found.',
      });
    }

    if (application.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to access this job application.',
      });
    }

    return res.status(200).json({
      success: true,
      application,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @desc    Create a new job application
 * @route   POST /api/applications
 * @access  Private
 */
export const createApplication = async (req, res, next) => {
  try {
    const fields = pickApplicationFields(req.body);

    const application = await Application.create({
      ...fields,
      user: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: 'Job application added successfully.',
      application,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @desc    Update an existing job application (owner only)
 * @route   PUT /api/applications/:id
 * @access  Private
 */
export const updateApplication = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found.',
      });
    }

    if (application.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to update this job application.',
      });
    }

    const updates = pickApplicationFields(req.body);
    application.set(updates);
    const updatedApplication = await application.save();

    return res.status(200).json({
      success: true,
      message: 'Job application updated successfully.',
      application: updatedApplication,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @desc    Delete a job application (owner only)
 * @route   DELETE /api/applications/:id
 * @access  Private
 */
export const deleteApplication = async (req, res, next) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Job application not found.',
      });
    }

    if (application.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this job application.',
      });
    }

    await application.deleteOne();

    return res.status(200).json({
      success: true,
      message: 'Job application deleted successfully.',
    });
  } catch (error) {
    return next(error);
  }
};
