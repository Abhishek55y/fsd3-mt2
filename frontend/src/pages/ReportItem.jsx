import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import ItemForm from '../components/ItemForm';
import { createItem } from '../services/item.service';

function ReportItem() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [createdItem, setCreatedItem] = useState(null);

  useEffect(() => {
    document.title = 'Report Item | Campus Lost and Found Portal';
  }, []);

  const handleCreate = async (payload) => {
    setIsSubmitting(true);
    setError('');
    try {
      const response = await createItem(payload);
      setCreatedItem(response.data);
    } catch (err) {
      setError(err.message || 'Failed to submit item report. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="form-layout">
      <div className="page-header">
        <div>
          <h1 className="page-title">Report a Lost or Found Item</h1>
          <p className="page-subtitle">
            Submit complete item details and your campus contact information. Every new report
            starts with an <strong>Open</strong> status.
          </p>
        </div>
        <Link to="/items" className="btn btn-secondary">
          Browse Items
        </Link>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <div>
            <div className="alert-title">Submission failed</div>
            <p>{error}</p>
          </div>
        </div>
      )}

      {createdItem ? (
        <div className="card card-padded">
          <div className="alert alert-success" style={{ marginBottom: '1.25rem' }}>
            <div>
              <div className="alert-title">Report submitted successfully</div>
              <p>
                <strong>{createdItem.itemName}</strong> has been logged as a{' '}
                <strong>{createdItem.reportType}</strong> item with status{' '}
                <strong>{createdItem.status}</strong>.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <Link to={`/items/${createdItem._id}`} className="btn btn-primary">
              View Item Details
            </Link>
            <Link to="/items" className="btn btn-secondary">
              Browse All Items
            </Link>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => setCreatedItem(null)}
            >
              Submit Another Report
            </button>
          </div>
        </div>
      ) : (
        <div className="card card-padded">
          <ItemForm
            onSubmit={handleCreate}
            isSubmitting={isSubmitting}
            submitLabel="Submit Report"
          />
        </div>
      )}
    </section>
  );
}

export default ReportItem;
