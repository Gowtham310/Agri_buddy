import { useState } from 'react';
import './ResultCard.css';

export default function ResultCard({ result, imagePreview }) {
    const [barLoaded, setBarLoaded] = useState(false);

    // Trigger bar animation on mount
    setTimeout(() => setBarLoaded(true), 100);

    const isHealthy = result.isHealthy;
    const confidence = result.confidence || 0;

    const confidenceColor = confidence >= 80
        ? 'var(--green-500)'
        : confidence >= 60
            ? 'var(--amber-400)'
            : 'var(--red-400)';

    return (
        <div className="result-card fade-in card">
            <div className="result-header">
                <div className="result-header-left">
                    <span className="section-tag">🔬 Detection Result</span>
                    <h2 className="result-disease">{result.diseaseName}</h2>
                </div>
                {imagePreview && (
                    <div className="result-thumb">
                        <img src={imagePreview} alt="Scanned crop" />
                    </div>
                )}
            </div>

            <div className="result-badges">
                <span className={`badge ${isHealthy ? 'badge-healthy' : 'badge-disease'}`}>
                    {isHealthy ? '✅ Healthy' : '⚠️ Disease Detected'}
                </span>
                {result.isMock && (
                    <span className="badge badge-mock">🎭 Demo Mode</span>
                )}
            </div>

            <div className="result-confidence">
                <div className="conf-label">
                    <span>Confidence</span>
                    <span style={{ color: confidenceColor, fontWeight: 700 }}>{confidence}%</span>
                </div>
                <div className="confidence-bar">
                    <div
                        className="confidence-bar-fill"
                        style={{
                            width: barLoaded ? `${confidence}%` : '0%',
                            background: `linear-gradient(90deg, ${confidenceColor}, ${confidenceColor}88)`,
                        }}
                    />
                </div>
            </div>

            {result.isMock && (
                <div className="alert alert-info" style={{ marginTop: 16 }}>
                    <span>ℹ️</span>
                    <span>Demo mode active. Add your <strong>PLANT_API_KEY</strong> in <code>server/.env</code> for real detection.</span>
                </div>
            )}
        </div>
    );
}
