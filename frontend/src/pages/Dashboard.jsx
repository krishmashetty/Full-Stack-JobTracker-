import { useCallback, useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Award,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  FileText,
  Filter,
  Layers,
  MapPin,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import StatusBadge from '../components/StatusBadge';
import ApplicationCard from '../components/ApplicationCard';
import Loading from '../components/Loading';
import useAuth from '../hooks/useAuth';
import {
  deleteApplication,
  getApplications,
} from '../services/applicationService';
import { getApiErrorMessage } from '../services/api';
import { APPLICATION_STATUSES, formatDate } from '../utils/validators';

const INITIAL_SUMMARY = {
  total: 0,
  Applied: 0,
  Interview: 0,
  Selected: 0,
  Rejected: 0,
  'Offer Received': 0,
};

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [applications, setApplications] = useState([]);
  const [summary, setSummary] = useState(INITIAL_SUMMARY);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState(location.state?.successMessage || '');

  // Search, filter & sort states
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortOrder, setSortOrder] = useState('newest');

  // Modals state
  const [selectedApp, setSelectedApp] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Clear router navigation state after reading initial success banner
  useEffect(() => {
    if (location.state?.successMessage) {
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.pathname, location.state, navigate]);

  // Debounce company search input so typing feels smooth without spamming API
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = { sort: sortOrder };
      if (debouncedSearch) {
        params.search = debouncedSearch;
      }
      if (statusFilter !== 'All') {
        params.status = statusFilter;
      }

      const data = await getApplications(params);
      setApplications(data.applications || []);
      setSummary(data.summary || INITIAL_SUMMARY);
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to load job applications.'));
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, statusFilter, sortOrder]);

  useEffect(() => {
    loadApplications();
  }, [loadApplications]);

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    setDeleting(true);
    setError('');
    try {
      await deleteApplication(deleteTarget._id);
      setSuccessMsg(
        `Removed "${deleteTarget.role}" at ${deleteTarget.company}.`
      );
      if (selectedApp?._id === deleteTarget._id) {
        setSelectedApp(null);
      }
      setDeleteTarget(null);
      await loadApplications();
    } catch (err) {
      setError(getApiErrorMessage(err, 'Failed to delete the application.'));
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const resetFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setStatusFilter('All');
    setSortOrder('newest');
  };

  const hasActiveFilters = Boolean(debouncedSearch) || statusFilter !== 'All';

  const summaryCards = [
    {
      key: 'All',
      label: 'Total Applications',
      value: summary.total,
      icon: Layers,
      accentClass: 'stat-total',
    },
    {
      key: 'Applied',
      label: 'Applied',
      value: summary.Applied,
      icon: Clock,
      accentClass: 'stat-applied',
    },
    {
      key: 'Interview',
      label: 'Interviews',
      value: summary.Interview,
      icon: Sparkles,
      accentClass: 'stat-interview',
    },
    {
      key: 'Selected',
      label: 'Selected',
      value: summary.Selected,
      icon: Trophy,
      accentClass: 'stat-selected',
    },
    {
      key: 'Rejected',
      label: 'Rejected',
      value: summary.Rejected,
      icon: XCircle,
      accentClass: 'stat-rejected',
    },
    {
      key: 'Offer Received',
      label: 'Offers Received',
      value: summary['Offer Received'],
      icon: Award,
      accentClass: 'stat-offer',
    },
  ];

  return (
    <div className="app-layout">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="app-main">
        <Navbar
          title="Dashboard"
          subtitle={`Welcome back, ${user?.name?.split(' ')[0] || 'there'}`}
          onMenuToggle={() => setSidebarOpen(true)}
        />

        <main className="page-content">
          {successMsg && (
            <div className="alert alert-success alert-dismissible" role="status">
              <div className="alert-body">
                <CheckCircle2 size={18} />
                <span>{successMsg}</span>
              </div>
              <button
                type="button"
                className="alert-close"
                onClick={() => setSuccessMsg('')}
                aria-label="Dismiss notification"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {error && (
            <div className="alert alert-error alert-dismissible" role="alert">
              <div className="alert-body">
                <AlertCircle size={18} />
                <span>{error}</span>
              </div>
              <button
                type="button"
                className="alert-close"
                onClick={() => setError('')}
                aria-label="Dismiss error"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {/* 6 KPI Summary Cards */}
          <section className="stats-grid" aria-label="Application status summary">
            {summaryCards.map((card) => {
              const IconComponent = card.icon;
              const isSelectedCard =
                card.key === 'All'
                  ? statusFilter === 'All'
                  : statusFilter === card.key;

              return (
                <button
                  key={card.key}
                  type="button"
                  onClick={() => setStatusFilter(card.key)}
                  className={`stat-card ${card.accentClass} ${
                    isSelectedCard ? 'stat-card-active' : ''
                  }`}
                >
                  <div className="stat-card-header">
                    <span className="stat-label">{card.label}</span>
                    <span className="stat-icon-box">
                      <IconComponent size={18} />
                    </span>
                  </div>
                  <p className="stat-value">{card.value}</p>
                </button>
              );
            })}
          </section>

          {/* Applications Panel */}
          <section className="panel-card">
            <div className="panel-header">
              <div>
                <h2 className="panel-title">Job Applications</h2>
                <p className="panel-subtitle">
                  {applications.length}{' '}
                  {applications.length === 1 ? 'application' : 'applications'}{' '}
                  {hasActiveFilters ? 'matching current filters' : 'in your pipeline'}
                </p>
              </div>
              <Link to="/applications/add" className="btn btn-primary">
                <Plus size={17} />
                Add Application
              </Link>
            </div>

            {/* Search, Filter & Sort Toolbar */}
            <div className="toolbar">
              <div className="search-box">
                <Search size={17} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search by company name..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  aria-label="Search applications by company name"
                />
                {searchInput && (
                  <button
                    type="button"
                    className="search-clear"
                    onClick={() => setSearchInput('')}
                    aria-label="Clear search"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              <div className="toolbar-controls">
                <div className="select-wrap">
                  <Filter size={15} className="select-icon" />
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    aria-label="Filter by application status"
                  >
                    <option value="All">All Statuses</option>
                    {APPLICATION_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="select-wrap">
                  <Calendar size={15} className="select-icon" />
                  <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                    aria-label="Sort by applied date"
                  >
                    <option value="newest">Newest Applied</option>
                    <option value="oldest">Oldest Applied</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Content Area */}
            {loading ? (
              <Loading message="Fetching your job applications..." />
            ) : applications.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">
                  <Briefcase size={30} />
                </div>
                {hasActiveFilters ? (
                  <>
                    <h3>No matching applications found</h3>
                    <p>
                      Try adjusting your company search or status filter to see more records.
                    </p>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={resetFilters}
                    >
                      Reset Filters
                    </button>
                  </>
                ) : (
                  <>
                    <h3>No job applications yet</h3>
                    <p>
                      Start tracking your job hunt by adding your first application.
                    </p>
                    <Link to="/applications/add" className="btn btn-primary">
                      <Plus size={17} />
                      Add Your First Application
                    </Link>
                  </>
                )}
              </div>
            ) : (
              <>
                {/* Desktop Table */}
                <div className="table-responsive desktop-only">
                  <table className="applications-table">
                    <thead>
                      <tr>
                        <th>Company</th>
                        <th>Job Role</th>
                        <th>Applied Date</th>
                        <th>Status</th>
                        <th>Location</th>
                        <th className="text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {applications.map((app) => (
                        <tr key={app._id}>
                          <td>
                            <div className="table-company-cell">
                              <span className="company-monogram" aria-hidden="true">
                                {app.company?.charAt(0)?.toUpperCase() || 'C'}
                              </span>
                              <div>
                                <span className="company-name-text">{app.company}</span>
                                {app.jobType && (
                                  <span className="company-subtext">{app.jobType}</span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="role-text">{app.role}</span>
                            {app.salary && (
                              <span className="company-subtext">{app.salary}</span>
                            )}
                          </td>
                          <td className="date-cell">{formatDate(app.appliedDate)}</td>
                          <td>
                            <StatusBadge status={app.status} />
                          </td>
                          <td className="location-cell">
                            {app.location || <span className="muted-dash">—</span>}
                          </td>
                          <td>
                            <div className="table-actions">
                              <button
                                type="button"
                                className="icon-action-btn"
                                onClick={() => setSelectedApp(app)}
                                title="View Details"
                                aria-label={`View details for ${app.company}`}
                              >
                                <Eye size={16} />
                              </button>
                              <button
                                type="button"
                                className="icon-action-btn"
                                onClick={() => navigate(`/applications/edit/${app._id}`)}
                                title="Edit Application"
                                aria-label={`Edit ${app.company}`}
                              >
                                <Pencil size={16} />
                              </button>
                              <button
                                type="button"
                                className="icon-action-btn icon-action-danger"
                                onClick={() => setDeleteTarget(app)}
                                title="Delete Application"
                                aria-label={`Delete ${app.company}`}
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile & Tablet Cards */}
                <div className="cards-list mobile-tablet-only">
                  {applications.map((app) => (
                    <ApplicationCard
                      key={app._id}
                      application={app}
                      onView={(record) => setSelectedApp(record)}
                      onEdit={(id) => navigate(`/applications/edit/${id}`)}
                      onDelete={(record) => setDeleteTarget(record)}
                    />
                  ))}
                </div>
              </>
            )}
          </section>
        </main>
      </div>

      {/* View Application Details Modal */}
      {selectedApp && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedApp(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="detail-modal-title"
        >
          <div className="modal-card modal-lg" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div className="modal-title-group">
                <div className="company-avatar" aria-hidden="true">
                  <Building2 size={20} />
                </div>
                <div>
                  <h2 id="detail-modal-title">{selectedApp.role}</h2>
                  <p className="modal-subtitle">{selectedApp.company}</p>
                </div>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => setSelectedApp(null)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-body">
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label">Status</span>
                  <div>
                    <StatusBadge status={selectedApp.status} />
                  </div>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Applied Date</span>
                  <span className="detail-value">
                    {formatDate(selectedApp.appliedDate)}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Location</span>
                  <span className="detail-value">
                    <MapPin size={14} className="inline-icon" />
                    {selectedApp.location || 'Not specified'}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Job Type</span>
                  <span className="detail-value">
                    {selectedApp.jobType || 'Not specified'}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Salary / Package</span>
                  <span className="detail-value">
                    {selectedApp.salary || 'Not specified'}
                  </span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Job Posting URL</span>
                  {selectedApp.jobUrl ? (
                    <a
                      href={selectedApp.jobUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="detail-link"
                    >
                      Open Posting <ExternalLink size={13} />
                    </a>
                  ) : (
                    <span className="detail-value">Not provided</span>
                  )}
                </div>
              </div>

              <div className="detail-section">
                <span className="detail-label">
                  <FileText size={14} className="inline-icon" /> Job Description
                </span>
                <p className="detail-paragraph">
                  {selectedApp.description || 'No job description added.'}
                </p>
              </div>

              <div className="detail-section">
                <span className="detail-label">Personal Notes</span>
                <p className="detail-paragraph">
                  {selectedApp.notes || 'No notes recorded yet.'}
                </p>
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setSelectedApp(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  const id = selectedApp._id;
                  setSelectedApp(null);
                  navigate(`/applications/edit/${id}`);
                }}
              >
                <Pencil size={15} />
                Edit Application
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          className="modal-backdrop"
          onClick={() => !deleting && setDeleteTarget(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-modal-title"
        >
          <div className="modal-card modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2 id="delete-modal-title">Delete Application?</h2>
              <button
                type="button"
                className="modal-close-btn"
                onClick={() => !deleting && setDeleteTarget(null)}
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <p className="delete-confirm-text">
                Are you sure you want to permanently remove{' '}
                <strong>{deleteTarget.role}</strong> at{' '}
                <strong>{deleteTarget.company}</strong>? This action cannot be undone.
              </p>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleConfirmDelete}
                disabled={deleting}
              >
                {deleting ? 'Deleting...' : 'Delete Application'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
