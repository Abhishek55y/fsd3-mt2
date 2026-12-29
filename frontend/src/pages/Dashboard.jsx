import React, { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service';
import StatusBadge from '../components/StatusBadge';

const formatDate = (dateValue) => {
  if (!dateValue) return '—';
  return new Date(dateValue).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
};

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadStats = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await getDashboardStats();
      setStats(data);
    } catch (err) {
      setError(err.message || 'Unable to load dashboard statistics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    document.title = 'Dashboard | Campus Lost and Found Portal';
    loadStats();
  }, [loadStats]);

  const totalReports = stats?.totalReports ?? 0;
  const maxCategoryCount = Math.max(
    1,
    ...(stats?.categoryBreakdown?.map((entry) => entry.count) || [0])
  );

  return (
    <section>
      <div className="portal-banner">
        <div>
          <h1>Campus Lost and Found Portal</h1>
          <p>
            Report misplaced or discovered belongings across campus, search active listings,
            and update report status as items are claimed or returned.
          </p>
        </div>
        <div className="banner-actions">
          <Link to="/report" className="btn btn-banner-light" id="hero-report-btn">
            + Report an Item
          </Link>
          <Link to="/items" className="btn btn-banner-outline" id="hero-browse-btn">
            Browse All Items
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          <div>
            <div className="alert-title">Could not reach the backend API</div>
            <p>{error}</p>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={loadStats}>
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <div className="card state-card">
          <div className="spinner" aria-hidden="true" />
          <p className="state-text">Loading portal statistics...</p>
        </div>
      ) : (
        <>
          <div className="stats-grid" aria-label="Portal statistics">
            <div className="stat-card">
              <div className="stat-label">Total Reports</div>
              <div className="stat-value" id="stat-total-reports">
                {stats?.totalReports ?? 0}
              </div>
              <div className="stat-meta">All submitted entries</div>
            </div>

            <div className="stat-card stat-lost">
              <div className="stat-label">Lost Items</div>
              <div className="stat-value" id="stat-total-lost">
                {stats?.totalLost ?? 0}
              </div>
              <div className="stat-meta">Reported missing</div>
            </div>

            <div className="stat-card stat-found">
              <div className="stat-label">Found Items</div>
              <div className="stat-value" id="stat-total-found">
                {stats?.totalFound ?? 0}
              </div>
              <div className="stat-meta">Awaiting owners</div>
            </div>

            <div className="stat-card stat-open">
              <div className="stat-label">Open Reports</div>
              <div className="stat-value" id="stat-total-open">
                {stats?.totalOpen ?? 0}
              </div>
              <div className="stat-meta">Currently unresolved</div>
            </div>

            <div className="stat-card stat-returned">
              <div className="stat-label">Returned Items</div>
              <div className="stat-value" id="stat-total-returned">
                {stats?.totalReturned ?? 0}
              </div>
              <div className="stat-meta">
                {stats?.totalClaimed ? `${stats.totalClaimed} currently claimed` : 'Reunited with owners'}
              </div>
            </div>
          </div>

          <div className="dashboard-grid">
            <div className="card card-padded">
              <div className="section-header">
                <h2 className="section-title">Recent Reports</h2>
                <Link to="/items" className="section-link">
                  View all &rarr;
                </Link>
              </div>

              {stats?.recentItems?.length > 0 ? (
                <div className="recent-list">
                  {stats.recentItems.map((item) => (
                    <div key={item._id} className="recent-item">
                      <div>
                        <Link to={`/items/${item._id}`} className="recent-item-title">
                          {item.itemName}
                        </Link>
                        <div className="recent-item-meta">
                          {item.category} &bull; {item.location} &bull; {formatDate(item.reportDate)}
                        </div>
                      </div>
                      <div className="recent-item-badges">
                        <StatusBadge value={item.reportType} />
                        <StatusBadge value={item.status} />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="state-card" style={{ padding: '2rem 1rem' }}>
                  <p className="state-title">No reports submitted yet</p>
                  <p className="state-text">
                    Once students report lost or found items, the latest entries will appear here.
                  </p>
                  <Link to="/report" className="btn btn-primary btn-sm" style={{ marginTop: '0.5rem' }}>
                    Create First Report
                  </Link>
                </div>
              )}
            </div>

            <div className="card card-padded">
              <div className="section-header">
                <h2 className="section-title">Reports by Category</h2>
                <span className="form-hint">{totalReports} total</span>
              </div>

              <div className="category-list">
                {(stats?.categoryBreakdown || []).map((entry) => {
                  const widthPercent =
                    entry.count === 0 ? 0 : Math.round((entry.count / maxCategoryCount) * 100);

                  return (
                    <div key={entry.category} className="category-row">
                      <div className="category-row-header">
                        <Link
                          to={`/items?category=${encodeURIComponent(entry.category)}`}
                          className="category-name"
                        >
                          {entry.category}
                        </Link>
                        <span className="category-count">{entry.count}</span>
                      </div>
                      <div className="category-bar-track" aria-hidden="true">
                        <div
                          className="category-bar-fill"
                          style={{ width: `${widthPercent}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default Dashboard;
