import { STATUS_LABELS } from '../constants';
import type { ReportStatus } from '../types';

const STATUSES = Object.keys(STATUS_LABELS) as ReportStatus[];

export function Legend() {
  return (
    <div className="legend">
      {STATUSES.map((status) => (
        <span key={status}>
          <i className={`dot ${status}`} />
          {STATUS_LABELS[status]}
        </span>
      ))}
    </div>
  );
}
