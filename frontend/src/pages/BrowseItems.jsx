import React, { useCallback, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ItemList from '../components/ItemList';
import {
  ITEM_CATEGORIES,
  ITEM_STATUSES,
  REPORT_TYPES,
  deleteItem,
  getItems,
} from '../services/item.service';

function BrowseItems() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [reportType, setReportType] = useState(searchParams.get('reportType') || 'All');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [status, setStatus] = useState(searchParams.get('status') || 'All');

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const [pendingDelete, setPendingDelete] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    document.title = 'Browse Items | Campus Lost and Found Portal';
  }, []);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await getItems({ search, reportType, category, status });
      setItems(response.data || []);
    } catch (err) {
      setError(err.message || 'Unable to load reported items.');
    } finally {
      setLoading(false);
    }
  }, [search, reportType, category, status]);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchItems();
    }, 180);

    return () => clearTimeout(timer);
  }, [fetchItems]);

  useEffect(() => {
    const nextParams = new URLSearchParams();
    if (search.trim()) nextParams.set('search', search.trim());
    if (reportType !== 'All') nextParams.set('reportType', reportType);
    if (category !== 'All') nextParams.set('category', category);
    if (status !== 'All') nextParams.set('status', status);
    setSearchParams(nextParams, { replace: true });
  }, [search, reportType, category, status, setSearchParams]);

  const hasFilters =
    Boolean(search.trim()) ||
    reportType !== 'All' ||
    category !== 'All' ||
    status !== 'All';

  const handleClearFilters = () => {
    setSearch('');
    setReportType('All');
    setCategory('All');
    setStatus('All');
  };

  const handleConfirmDelete = async () => {
    if (!pendingDelete) return;

    setDeletingId(pendingDelete._id);
    setError('');
    setFeedback('');

    try {
      await deleteItem(pendingDelete._id);
      setItems((prev) => prev.filter((item) => item._id !== pendingDelete._id));
      setFeedback(`Deleted report "${pendingDelete.itemName}".`);
      setPendingDelete(null);
    } catch (err) {
      setError(err.message || 'Failed to delete item report.');
      setPendingDelete(null);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Browse Reported Items</h1>
          <p className="page-subtitle">
            Search by item name or filter by type, category, and current resolution status.
          </p>
        </div>
        <Link to="/report" className="btn btn-primary">
          + Report Item
        </Link>
      </div>

      <div className="card filters-card">
        <div className="filters-grid">
          <div className="form-group">
            <label htmlFor="search-input" className="form-label">
              Search Item Name
            </label>
            <div className="search-input-wrap">
              <svg
                className="search-icon"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
              </svg>
              <input
                id="search-input"
                type="search"
                className="form-input"
                placeholder="Search e.g., laptop, ID card, bottle..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="filter-type" className="form-label">
              Type
            </label>
            <select
              id="filter-type"
              className="form-select"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
            >
              <option value="All">All Types</option>
              {REPORT_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="filter-category" className="form-label">
              Category
            </label>
            <select
              id="filter-category"
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              {ITEM_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="filter-status" className="form-label">
              Status
            </label>
            <select
              id="filter-status"
              className="form-select"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="All">All Statuses</option>
              {ITEM_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleClearFilters}
            disabled={!hasFilters}
            id="clear-filters-btn"
          >
            Reset
          </button>
        </div>

        <div className="filter-meta">
          <span>
            Showing <strong>{items.length}</strong> {items.length === 1 ? 'report' : 'reports'}
            {hasFilters ? ' matching your filters' : ''}
          </span>
        </div>
      </div>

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
            <div className="alert-title">Error loading items</div>
            <p>{error}</p>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={fetchItems}>
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="card state-card">
          <div className="spinner" aria-hidden="true" />
          <p className="state-text">Fetching reported items...</p>
        </div>
      ) : items.length === 0 ? (
        <div className="card state-card">
          <h2 className="state-title">
            {hasFilters ? 'No matching items found' : 'No item reports yet'}
          </h2>
          <p className="state-text">
            {hasFilters
              ? 'Try adjusting your search keywords or resetting the selected filters.'
              : 'Be the first to report a lost or found item on campus.'}
          </p>
          {hasFilters ? (
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleClearFilters}>
              Clear Filters
            </button>
          ) : (
            <Link to="/report" className="btn btn-primary btn-sm">
              + Report Item
            </Link>
          )}
        </div>
      ) : (
        <ItemList
          items={items}
          onDeleteRequest={(item) => setPendingDelete(item)}
          deletingId={deletingId}
        />
      )}

      {pendingDelete && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="delete-modal-title">
          <div className="modal-card">
            <h2 id="delete-modal-title" className="modal-title">
              Delete Item Report?
            </h2>
            <p className="modal-body">
              Are you sure you want to permanently remove{' '}
              <strong>{pendingDelete.itemName}</strong>? This action cannot be undone.
            </p>
            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setPendingDelete(null)}
                disabled={Boolean(deletingId)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleConfirmDelete}
                disabled={Boolean(deletingId)}
                id="confirm-delete-modal-btn"
              >
                {deletingId ? 'Deleting...' : 'Delete Report'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default BrowseItems;
