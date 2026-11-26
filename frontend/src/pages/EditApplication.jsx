import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Banknote,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ChevronDown,
  CircleAlert,
  FileText,
  Link2,
  MapPin,
  NotebookPen,
  Save,
  Tag,
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import Loading from '../components/Loading';
import {
  getApplicationById,
  updateApplication,
} from '../services/applicationService';
import { getApiErrorMessage } from '../services/api';
import {
  APPLICATION_STATUSES,
  JOB_TYPES,
  toDateInputValue,
  validateApplicationForm,
} from '../utils/validators';

const EditApplication = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [formData, setFormData] = useState({
    company: '',
    role: '',
    status: 'Applied',
    appliedDate: '',
    location: '',
    jobType: '',
    salary: '',
    jobUrl: '',
    description: '',
    notes: '',
  });
  const [loadingRecord, setLoadingRecord] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchApplication = async () => {
      setLoadingRecord(true);
      setLoadError('');
      try {
        const data = await getApplicationById(id);
        if (isMounted && data?.application) {
          const app = data.application;
          setFormData({
            company: app.company || '',
            role: app.role || '',
            status: app.status || 'Applied',
            appliedDate: toDateInputValue(app.appliedDate),
            location: app.location || '',
            jobType: app.jobType || '',
            salary: app.salary || '',
            jobUrl: app.jobUrl || '',
            description: app.description || '',
            notes: app.notes || '',
          });
        }
      } catch (err) {
        if (isMounted) {
          setLoadError(
            getApiErrorMessage(err, 'Could not load this job application.')
          );
        }
      } finally {
        if (isMounted) {
          setLoadingRecord(false);
        }
      }
    };

    fetchApplication();

    return () => {
      isMounted = false;
    };
  }, [id]);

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
    const validationErrors = validateApplicationForm(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    setApiError('');
    try {
      await updateApplication(id, formData);
      navigate('/dashboard', {
        state: {
          successMessage: `Updated "${formData.role.trim()}" at ${formData.company.trim()}.`,
        },
      });
    } catch (err) {
      setApiError(getApiErrorMessage(err, 'Failed to update job application.'));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="app-layout">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="app-main">
        <Navbar
          title="Edit Application"
          subtitle="Update status, notes, or job details"
          onMenuToggle={() => setSidebarOpen(true)}
        />

        <main className="page-content">
          <div className="form-page-header">
            <Link to="/dashboard" className="back-link">
              <ArrowLeft size={16} strokeWidth={1.8} />
              Back to Dashboard
            </Link>
          </div>

          <section className="panel-card form-card">
            {loadingRecord ? (
              <Loading message="Loading application details..." />
            ) : loadError ? (
              <div className="empty-state">
                <div className="alert alert-error" role="alert">
                  <CircleAlert size={18} strokeWidth={1.8} />
                  <span>{loadError}</span>
                </div>
                <Link to="/dashboard" className="btn btn-outline">
                  Return to Dashboard
                </Link>
              </div>
            ) : (
              <>
                <div className="form-card-header">
                  <h2>Update Application</h2>
                  <p>Fields marked with * are required.</p>
                </div>

                {apiError && (
                  <div className="alert alert-error" role="alert">
                    <CircleAlert size={18} strokeWidth={1.8} />
                    <span>{apiError}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="app-form" noValidate>
                  <div className="form-grid">
                    <div className="form-group">
                      <label htmlFor="company" className="label-with-icon">
                        <Building2 size={14} strokeWidth={1.8} />
                        Company Name *
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        placeholder="e.g., Stripe"
                        value={formData.company}
                        onChange={handleChange}
                        className={errors.company ? 'input-error' : ''}
                      />
                      {errors.company && (
                        <p className="field-error">{errors.company}</p>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="role" className="label-with-icon">
                        <BriefcaseBusiness size={14} strokeWidth={1.8} />
                        Job Role *
                      </label>
                      <input
                        id="role"
                        name="role"
                        type="text"
                        placeholder="e.g., Full-Stack Software Engineer"
                        value={formData.role}
                        onChange={handleChange}
                        className={errors.role ? 'input-error' : ''}
                      />
                      {errors.role && <p className="field-error">{errors.role}</p>}
                    </div>

                    <div className="form-group">
                      <label htmlFor="status" className="label-with-icon">
                        <Tag size={14} strokeWidth={1.8} />
                        Application Status *
                      </label>
                      <div className="form-select-wrap">
                        <select
                          id="status"
                          name="status"
                          value={formData.status}
                          onChange={handleChange}
                          className={errors.status ? 'input-error' : ''}
                        >
                          {APPLICATION_STATUSES.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.8} className="form-select-chevron" />
                      </div>
                      {errors.status && (
                        <p className="field-error">{errors.status}</p>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="appliedDate" className="label-with-icon">
                        <CalendarDays size={14} strokeWidth={1.8} />
                        Applied Date *
                      </label>
                      <input
                        id="appliedDate"
                        name="appliedDate"
                        type="date"
                        value={formData.appliedDate}
                        onChange={handleChange}
                        className={errors.appliedDate ? 'input-error' : ''}
                      />
                      {errors.appliedDate && (
                        <p className="field-error">{errors.appliedDate}</p>
                      )}
                    </div>

                    <div className="form-group">
                      <label htmlFor="location" className="label-with-icon">
                        <MapPin size={14} strokeWidth={1.8} />
                        Job Location
                      </label>
                      <input
                        id="location"
                        name="location"
                        type="text"
                        placeholder="e.g., San Francisco, CA or Remote"
                        value={formData.location}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="jobType" className="label-with-icon">
                        <BriefcaseBusiness size={14} strokeWidth={1.8} />
                        Job Type
                      </label>
                      <div className="form-select-wrap">
                        <select
                          id="jobType"
                          name="jobType"
                          value={formData.jobType}
                          onChange={handleChange}
                        >
                          <option value="">Select job type (optional)</option>
                          {JOB_TYPES.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                        <ChevronDown size={16} strokeWidth={1.8} className="form-select-chevron" />
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="salary" className="label-with-icon">
                        <Banknote size={14} strokeWidth={1.8} />
                        Salary / Package
                      </label>
                      <input
                        id="salary"
                        name="salary"
                        type="text"
                        placeholder="e.g., $110,000 / year or 12 LPA"
                        value={formData.salary}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="jobUrl" className="label-with-icon">
                        <Link2 size={14} strokeWidth={1.8} />
                        Job Posting URL
                      </label>
                      <input
                        id="jobUrl"
                        name="jobUrl"
                        type="url"
                        placeholder="https://company.com/careers/role"
                        value={formData.jobUrl}
                        onChange={handleChange}
                        className={errors.jobUrl ? 'input-error' : ''}
                      />
                      {errors.jobUrl && (
                        <p className="field-error">{errors.jobUrl}</p>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="description" className="label-with-icon">
                      <FileText size={14} strokeWidth={1.8} />
                      Job Description
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={4}
                      placeholder="Key responsibilities, requirements, or tech stack..."
                      value={formData.description}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="notes" className="label-with-icon">
                      <NotebookPen size={14} strokeWidth={1.8} />
                      Notes
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      placeholder="Referral contact, interview schedule, or follow-up notes..."
                      value={formData.notes}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-actions">
                    <Link to="/dashboard" className="btn btn-outline">
                      Cancel
                    </Link>
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={submitting}
                    >
                      <Save size={16} strokeWidth={1.8} />
                      {submitting ? 'Updating...' : 'Update Application'}
                    </button>
                  </div>
                </form>
              </>
            )}
          </section>
        </main>
      </div>
    </div>
  );
};

export default EditApplication;
