import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getScanHistory, deleteScan } from '../services/api';
import './HistoryPage.css';

function formatDate(dateStr) {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
        hour: '2-digit', minute: '2-digit',
    });
}

export default function HistoryPage() {
    const [scans, setScans] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [deleting, setDeleting] = useState(null);

    useEffect(() => {
        fetchHistory();
    }, []);

    async function fetchHistory() {
        setLoading(true);
        setError(null);
        try {
            const res = await getScanHistory();
            if (res.success) setScans(res.data);
        } catch (err) {
            setError('Could not load history. Is the backend running?');
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(id) {
        setDeleting(id);
        try {
            await deleteScan(id);
            setScans((prev) => prev.filter((s) => s._id !== id));
        } catch {
            alert('Failed to delete. Try again.');
        } finally {
            setDeleting(null);
        }
    }

    return (
        <div className="history-page page">
            <div className="bg-animated">
                <div className="bg-orb"></div>
                <div className="bg-orb"></div>
            </div>

            <div className="container">
                <div className="page-header fade-in">
                    <div className="section-tag">📋 Scan Records</div>
                    <h1 className="page-title">Scan History</h1>
                    <p className="page-desc">All your previous crop scans and detection results.</p>
                </div>

                {loading && (
                    <div className="history-loading fade-in">
                        <div className="loading-spinner"></div>
                        <p>Loading history...</p>
                    </div>
                )}

                {error && (
                    <div className="alert alert-error fade-in" style={{ maxWidth: 560, margin: '0 auto' }}>
                        <span>❌</span> <span>{error}</span>
                    </div>
                )}

                {!loading && !error && scans.length === 0 && (
                    <div className="empty-state fade-in">
                        <span className="emoji">🌱</span>
                        <h3>No scans yet</h3>
                        <p>Upload your first crop photo to get started!</p>
                        <Link to="/scan" className="btn btn-primary" style={{ marginTop: 20 }}>
                            🔬 Scan a Crop
                        </Link>
                    </div>
                )}

                {!loading && scans.length > 0 && (
                    <>
                        <div className="history-stats fade-in">
                            <span className="history-count">{scans.length} scan{scans.length !== 1 ? 's' : ''} found</span>
                            <button className="btn btn-outline" onClick={fetchHistory} style={{ padding: '7px 14px', fontSize: '0.82rem' }}>
                                🔄 Refresh
                            </button>
                        </div>

                        <div className="history-grid fade-in-1">
                            {scans.map((scan, i) => (
                                <div key={scan._id} className={`history-card card fade-in-${(i % 3) + 1}`}>
                                    <div className="history-card-header">
                                        <div className={`history-status-dot ${scan.isHealthy ? 'dot-healthy' : 'dot-diseased'}`}></div>
                                        <div className="history-disease">
                                            <h3 className="hc-disease-name">{scan.diseaseName}</h3>
                                            <p className="hc-date">{formatDate(scan.createdAt)}</p>
                                        </div>
                                        <span className={`badge ${scan.isHealthy ? 'badge-healthy' : 'badge-disease'} hc-badge`}>
                                            {scan.isHealthy ? '✅ Healthy' : '⚠️ Disease'}
                                        </span>
                                    </div>

                                    <hr className="divider" />

                                    <div className="hc-confidence">
                                        <span className="hc-conf-label">Confidence</span>
                                        <span className="hc-conf-val">{scan.confidence}%</span>
                                    </div>
                                    <div className="confidence-bar" style={{ marginTop: 6 }}>
                                        <div
                                            className="confidence-bar-fill"
                                            style={{ width: `${scan.confidence}%` }}
                                        />
                                    </div>

                                    <div className="hc-treatments">
                                        <span className="hc-treatment-count">🌿 {scan.treatments?.organic?.length || 0} organic</span>
                                        <span className="hc-treatment-count">🧪 {scan.treatments?.chemical?.length || 0} chemical</span>
                                    </div>

                                    <div className="hc-actions">
                                        <button
                                            className="btn btn-danger"
                                            onClick={() => handleDelete(scan._id)}
                                            disabled={deleting === scan._id}
                                            style={{ padding: '7px 14px', fontSize: '0.82rem' }}
                                        >
                                            {deleting === scan._id ? 'Deleting...' : '🗑 Delete'}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
