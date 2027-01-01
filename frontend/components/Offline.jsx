import './Offline.css'

export default function OfflineBanner() {
  return (
    <div className="offline-banner" role="status" aria-live="polite">
      <div className="signal-icon-box" aria-hidden="true">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="2" y1="2" x2="22" y2="22" />
          <path d="M8.5 16.5a5 5 0 0 1 7 0" />
          <path d="M2 8.82a15 15 0 0 1 4.17-2.65" />
          <path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76" />
          <path d="M16.85 11.25a10 10 0 0 1 2.22 1.68" />
          <path d="M5 12.859a10 10 0 0 1 5.17-2.69" />
          <circle cx="12" cy="20" r="1" />
        </svg>
      </div>

      <div className="offline-content">
        <div className="offline-title-row">
          <span className="status-dot" />
          <h2 className="offline-title">You are offline</h2>
        </div>
        <p className="offline-desc">
          No internet connection detected. Changes will sync once you reconnect.
        </p>
      </div>

      <button className="retry-btn" onClick={()=>{
        location.reload()
      }} type="button" aria-label="Retry connection">
        Retry
      </button>
    </div>
  );
}