import { Building2, Calendar, Eye, MapPin, Pencil, Trash2 } from 'lucide-react';
import StatusBadge from './StatusBadge';
import { formatDate } from '../utils/validators';

/**
 * Responsive card representation of a job application for mobile & tablet viewports.
 */
const ApplicationCard = ({ application, onView, onEdit, onDelete }) => {
  return (
    <article className="app-card">
      <div className="app-card-top">
        <div className="app-card-company">
          <div className="company-avatar" aria-hidden="true">
            <Building2 size={18} />
          </div>
          <div>
            <h3 className="app-card-title">{application.company}</h3>
            <p className="app-card-role">{application.role}</p>
          </div>
        </div>
        <StatusBadge status={application.status} />
      </div>

      <div className="app-card-meta">
        <span className="meta-item">
          <Calendar size={14} />
          {formatDate(application.appliedDate)}
        </span>
        <span className="meta-item">
          <MapPin size={14} />
          {application.location || 'Not specified'}
        </span>
      </div>

      {(application.jobType || application.salary) && (
        <div className="app-card-tags">
          {application.jobType && <span className="soft-tag">{application.jobType}</span>}
          {application.salary && <span className="soft-tag">{application.salary}</span>}
        </div>
      )}

      <div className="app-card-actions">
        <button
          type="button"
          className="btn btn-outline btn-xs"
          onClick={() => onView(application)}
        >
          <Eye size={14} />
          Details
        </button>
        <button
          type="button"
          className="btn btn-outline btn-xs"
          onClick={() => onEdit(application._id)}
        >
          <Pencil size={14} />
          Edit
        </button>
        <button
          type="button"
          className="btn btn-danger-outline btn-xs"
          onClick={() => onDelete(application)}
        >
          <Trash2 size={14} />
          Delete
        </button>
      </div>
    </article>
  );
};

export default ApplicationCard;
