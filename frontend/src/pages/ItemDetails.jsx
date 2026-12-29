import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import ItemForm from '../components/ItemForm';
import {
  ITEM_STATUSES,
  deleteItem,
  getItemById,
  updateItem,
} from '../services/item.service';

const formatDate = (dateValue) => {
  if (!dateValue) return '—';
  return new Date(dateValue).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
};

const formatDateTime = (dateValue) => {
  if (!dateValue) return '—';
  return new Date(dateValue).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const [updatingStatus, setUpdatingStatus] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const loadItem = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getItemById(id);
      setItem(response.data);
      document.title = `${response.data.itemName} | Campus Lost and Found Portal`;
    } catch (err) {
      setError(err.message || 'Unable to load item details.');
      document.title = 'Item Details | Campus Lost and Found Portal';
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadItem();
  }, [loadItem]);

  const handleStatusChange = async (nextStatus) => {
    if (!item || item.status === nextStatus) return;

    setUpdatingStatus(nextStatus);
    setError('');
    setFeedback('');

    try {
      const response = await updateItem(item._id, { status: nextStatus });
      setItem(response.data);
      setFeedback(`Status updated to ${nextStatus}.`);
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    } finally {
      setUpdatingStatus('');
    }
  };

  const handleSaveEdit = async (payload) => {
    if (!item) return;

    setIsSavingEdit(true);
    setError('');
    setFeedback('');

    try {
      const response = await updateItem(item._id, payload);
      setItem(response.data);
      setIsEditing(false);
      setFeedback('Item details updated successfully.');
    } catch (err) {
      setError(err.message || 'Failed to update item details.');
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleDelete = async () => {
    if (!item) return;

    setIsDeleting(true);
    setError('');

    try {
      await deleteItem(item._id);
      navigate('/items', { replace: true });
    } catch (err) {
      setError(err.message || 'Failed to delete item report.');
      setIsDeleting(false);
      setConfirmingDelete(false);
    }
  };

  return (
    <section>
      <Link to="/items" className="back-link">
        &larr; Back to Browse Items
      </Link>

      {feedback && (
        <div className="alert alert-success" role="status">
          <p>{feedback}</p>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setFeedback('')}
          >
            Dismiss
          </button>
        </div>
      )}

      {error && (
        <div className="alert alert-error" role="alert">
          <div>
            <div className="alert-title">Something went wrong</div>
            <p>{error}</p>
          </div>
          {!item && (
            <button type="button" className="btn btn-secondary btn-sm" onClick={loadItem}>
              Retry
            </button>
          )}
        </div>
      )}

      {loading ? (
        <div className="card state-card">
          <div className="spinner" aria-hidden="true" />
          <p className="state-text">Loading item details...</p>
        </div>
      ) : !item ? (
        <div className="card state-card">
          <h1 className="state-title">Item report not found</h1>
          <p className="state-text">
            This report may have been deleted or the URL may be incorrect.
          </p>
          <Link to="/items" className="btn btn-primary btn-sm">
            Go to Browse Items
          </Link>
        </div>
      ) : isEditing ? (
        <div className="card card-padded form-layout">
          <div className="section-header">
            <h1 className="section-title" style={{ fontSize: '1.3rem' }}>
              Edit Item Report
            </h1>
          </div>
          <ItemForm
            initialData={item}
            onSubmit={handleSaveEdit}
            onCancel={() => setIsEditing(false)}
            isSubmitting={isSavingEdit}
            submitLabel="Save Changes"
            showStatusField
          />
        </div>
      ) : (
        <div className="details-layout">
          <article className="card card-padded">
            <div className="details-badges">
              <StatusBadge value={item.reportType} />
              <span className="badge badge-neutral">{item.category}</span>
              <StatusBadge value={item.status} />
            </div>

            <h1 className="details-title">{item.itemName}</h1>
            <p className="details-description">{item.description}</p>

            <div className="details-info-grid">
              <div>
                <div className="info-block-label">Campus Location</div>
                <div className="info-block-value">{item.location}</div>
              </div>
              <div>
                <div className="info-block-label">Report Date</div>
                <div className="info-block-value">{formatDate(item.reportDate)}</div>
              </div>
              <div>
                <div className="info-block-label">Reported By</div>
                <div className="info-block-value">{item.studentName}</div>
              </div>
              <div>
                <div className="info-block-label">Roll Number</div>
                <div className="info-block-value">{item.rollNumber}</div>
              </div>
              <div>
                <div className="info-block-label">Contact Email</div>
                <div className="info-block-value">
                  <a
                    href={`mailto:${item.contactEmail}`}
                    style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}
                  >
                    {item.contactEmail}
                  </a>
                </div>
              </div>
              <div>
                <div className="info-block-label">Report ID</div>
                <div className="info-block-value" style={{ fontFamily: 'monospace', fontSize: '0.84rem' }}>
                  {item._id}
                </div>
              </div>
              <div>
                <div className="info-block-label">Created At</div>
                <div className="info-block-value">{formatDateTime(item.createdAt)}</div>
              </div>
              <div>
                <div className="info-block-label">Last Updated</div>
                <div className="info-block-value">{formatDateTime(item.updatedAt)}</div>
              </div>
            </div>
          </article>

          <aside className="card card-padded">
            <h2 className="section-title">Update Status</h2>
            <p className="form-hint" style={{ marginTop: '0.3rem' }}>
              Keep this report accurate by marking it as Claimed or Returned once resolved.
            </p>

            <div className="status-panel-actions">
              {ITEM_STATUSES.map((statusOption) => {
                const isCurrent = item.status === statusOption;
                const isUpdating = updatingStatus === statusOption;

                return (
                  <button
                    key={statusOption}
                    type="button"
                    className={`btn status-option-btn ${isCurrent ? 'current' : ''}`}
                    onClick={() => handleStatusChange(statusOption)}
                    disabled={isCurrent || Boolean(updatingStatus)}
                    id={`status-btn-${statusOption.toLowerCase()}`}
                  >
                    <span>
                      {isUpdating ? `Updating to ${statusOption}...` : `Mark as ${statusOption}`}
                    </span>
                    <StatusBadge value={statusOption} showDot={false} />
                  </button>
                );
              })}
            </div>

            <hr className="panel-divider" />

            <div className="danger-zone-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setIsEditing(true)}
                id="edit-item-btn"
              >
                Edit Report Details
              </button>

              {!confirmingDelete ? (
                <button
                  type="button"
                  className="btn btn-danger-outline"
                  onClick={() => setConfirmingDelete(true)}
                  id="delete-item-details-btn"
                >
                  Delete Report
                </button>
              ) : (
                <div className="confirm-box" role="alertdialog" aria-label="Confirm deletion">
                  <p>
                    Permanently delete <strong>{item.itemName}</strong>?
                  </p>
                  <div className="confirm-box-actions">
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={handleDelete}
                      disabled={isDeleting}
                      id="confirm-delete-details-btn"
                    >
                      {isDeleting ? 'Deleting...' : 'Confirm Delete'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setConfirmingDelete(false)}
                      disabled={isDeleting}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </section>
  );
}

export default ItemDetails;
