export default function Loader() {
    return (
        <div className="loader-overlay">
            <div className="loader-box">
                <div className="loader-spinner"></div>
                <p className="loader-text">Analyzing your crop...</p>
                <p className="loader-sub">AI is detecting diseases 🌱</p>
            </div>
            <style>{`
        .loader-overlay {
          position: fixed;
          inset: 0;
          background: rgba(10, 15, 13, 0.85);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 999;
          animation: fadeInUp 0.3s ease;
        }
        .loader-box {
          text-align: center;
          padding: 40px;
          background: var(--bg-card);
          border: 1px solid var(--border-hover);
          border-radius: var(--radius-xl);
          box-shadow: var(--shadow-green);
        }
        .loader-spinner {
          width: 56px;
          height: 56px;
          border: 3px solid var(--border-color);
          border-top-color: var(--green-400);
          border-radius: 50%;
          animation: spin 0.9s linear infinite;
          margin: 0 auto 20px;
        }
        .loader-text {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 6px;
        }
        .loader-sub {
          font-size: 0.88rem;
          color: var(--text-muted);
        }
      `}</style>
        </div>
    );
}
