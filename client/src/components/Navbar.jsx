import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
    const location = useLocation();

    const links = [
        { to: '/', label: 'Home' },
        { to: '/scan', label: 'Scan Crop' },
        { to: '/history', label: 'History' },
    ];

    return (
        <nav className="navbar">
            <div className="container navbar-inner">
                <Link to="/" className="navbar-logo">
                    <span className="logo-icon">🌿</span>
                    <span className="logo-text">
                        Agri<span className="logo-accent">Buddy</span>
                    </span>
                </Link>

                <div className="navbar-links">
                    {links.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className={`nav-link ${location.pathname === link.to ? 'active' : ''}`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                <Link to="/scan" className="btn btn-primary nav-cta">
                    <span>🔬</span> Detect Disease
                </Link>
            </div>
        </nav>
    );
}
