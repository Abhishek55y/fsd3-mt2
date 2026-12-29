import React from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

const formatDate = (dateValue) => {
  if (!dateValue) return '—';
  return new Date(dateValue).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

function ItemList({ items, onDeleteRequest, deletingId = null }) {
  return (
    <div className="items-grid" id="items-grid">
      {items.map((item) => (
        <article key={item._id} className="item-card">
          <div className="item-card-top">
            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
              <StatusBadge value={item.reportType} />
              <span className="badge badge-neutral">{item.category}</span>
            </div>
            <StatusBadge value={item.status} />
          </div>

          <Link to={`/items/${item._id}`} className="item-card-title">
            {item.itemName}
          </Link>

          <p className="item-card-desc">{item.description}</p>

          <div className="item-meta-list">
            <div className="item-meta-row">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 21s7-6.2 7-11.2A7 7 0 0 0 5 9.8C5 14.8 12 21 12 21Z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              <span>
                <strong>{item.location}</strong>
              </span>
            </div>
            <div className="item-meta-row">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 10h18" />
              </svg>
              <span>{formatDate(item.reportDate)}</span>
            </div>
            <div className="item-meta-row">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c1.8-3.5 5-5 8-5s6.2 1.5 8 5" />
              </svg>
              <span>
                {item.studentName} ({item.rollNumber})
              </span>
            </div>
          </div>

          <div className="item-card-footer">
            <Link
              to={`/items/${item._id}`}
              className="btn btn-secondary btn-sm"
              id={`view-item-${item._id}`}
            >
              View Details
            </Link>
            <button
              type="button"
              className="btn btn-danger-outline btn-sm"
              onClick={() => onDeleteRequest(item)}
              disabled={deletingId === item._id}
              id={`delete-item-${item._id}`}
            >
              {deletingId === item._id ? 'Deleting...' : 'Delete'}
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}

export default ItemList;
