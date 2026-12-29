import React from 'react';

const VARIANT_MAP = {
  Lost: 'badge-lost',
  Found: 'badge-found',
  Open: 'badge-open',
  Claimed: 'badge-claimed',
  Returned: 'badge-returned',
};

function StatusBadge({ value, showDot = true }) {
  const variantClass = VARIANT_MAP[value] || 'badge-neutral';

  return (
    <span className={`badge ${variantClass}`}>
      {showDot && <span className="badge-dot" aria-hidden="true" />}
      {value}
    </span>
  );
}

export default StatusBadge;
