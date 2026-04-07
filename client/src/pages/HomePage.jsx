import { Link } from 'react-router-dom';
import './HomePage.css';

const features = [
    { icon: '📸', title: 'Upload Image', desc: 'Simply take a photo of your crop or leaf and upload it.' },
    { icon: '🤖', title: 'AI Detection', desc: 'Advanced AI identifies the disease from your image instantly.' },
    { icon: '💊', title: 'Get Treatment', desc: 'Receive organic and chemical treatment recommendations.' },
    { icon: '📋', title: 'Save History', desc: 'Every scan is saved so you can track crop health over time.' },
];

const stats = [
    { value: '50+', label: 'Diseases Detected' },
    { value: '95%', label: 'Detection Accuracy' },
    { value: '2s', label: 'Analysis Time' },
];

export default function HomePage() {
    return (
        <div className="home-page page">
            {/* Animated Background */}
            <div className="bg-animated">
                <div className="bg-orb"></div>
                <div className="bg-orb"></div>
                <div className="bg-orb"></div>
            </div>

            {/* Hero Section */}
            <section className="hero container fade-in">
                <div className="hero-tag section-tag">🌾 AI-Powered Agriculture</div>
                <h1 className="hero-title">
                    Detect Crop Diseases
                    <span className="hero-title-accent"> Instantly</span>
                </h1>
                <p className="hero-description">
                    Upload a photo of your crop and let our AI identify diseases in seconds.
                    Get personalized organic and chemical treatment recommendations to protect your harvest.
                </p>
                <div className="hero-actions">
                    <Link to="/scan" className="btn btn-primary hero-cta">
                        <span>🔬</span> Scan Your Crop
                    </Link>
                    <Link to="/history" className="btn btn-outline">
                        <span>📋</span> View History
                    </Link>
                </div>

                {/* Stats */}
                <div className="hero-stats">
                    {stats.map((s) => (
                        <div key={s.label} className="stat-item">
                            <span className="stat-value">{s.value}</span>
                            <span className="stat-label">{s.label}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Features */}
            <section className="features-section container fade-in-2">
                <div className="section-tag" style={{ marginBottom: 32 }}>✨ How It Works</div>
                <div className="features-grid">
                    {features.map((f, i) => (
                        <div key={i} className={`feature-card card fade-in-${i % 3 + 1}`}>
                            <div className="feature-icon">{f.icon}</div>
                            <h3 className="feature-title">{f.title}</h3>
                            <p className="feature-desc">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Banner */}
            <section className="cta-banner container fade-in-3">
                <div className="card cta-inner">
                    <h2>Ready to protect your crops?</h2>
                    <p>Early detection saves your harvest. Start scanning now — it's free!</p>
                    <Link to="/scan" className="btn btn-primary" style={{ marginTop: 20 }}>
                        <span>🌱</span> Start Scanning
                    </Link>
                </div>
            </section>
        </div>
    );
}
