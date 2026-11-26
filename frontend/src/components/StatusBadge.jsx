const STATUS_CLASS_MAP = {
  Applied: 'badge-applied',
  Interview: 'badge-interview',
  Selected: 'badge-selected',
  Rejected: 'badge-rejected',
  'Offer Received': 'badge-offer',
};

const StatusBadge = ({ status }) => {
  const badgeClass = STATUS_CLASS_MAP[status] || 'badge-applied';

  return (
    <span className={`status-badge ${badgeClass}`}>
      <span className="status-dot" aria-hidden="true" />
      {status}
    </span>
  );
};

export default StatusBadge;
