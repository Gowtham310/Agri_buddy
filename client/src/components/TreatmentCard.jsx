import './TreatmentCard.css';

export default function TreatmentCard({ treatments }) {
    const { organic = [], chemical = [] } = treatments || {};

    return (
        <div className="treatment-card card fade-in-1">
            <div className="section-tag">💊 Treatment Suggestions</div>

            <div className="treatment-grid">
                {/* Organic */}
                <div className="treatment-col organic-col">
                    <div className="treatment-col-header">
                        <span className="col-icon">🌿</span>
                        <div>
                            <h3 className="col-title">Organic Solutions</h3>
                            <p className="col-sub">Natural, eco-friendly remedies</p>
                        </div>
                    </div>
                    <ul className="treatment-list">
                        {organic.map((item, i) => (
                            <li key={i} className="treatment-item organic-item">
                                <span className="item-dot organic-dot"></span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Chemical */}
                <div className="treatment-col chemical-col">
                    <div className="treatment-col-header">
                        <span className="col-icon">🧪</span>
                        <div>
                            <h3 className="col-title">Chemical Solutions</h3>
                            <p className="col-sub">Targeted pesticide treatments</p>
                        </div>
                    </div>
                    <ul className="treatment-list">
                        {chemical.map((item, i) => (
                            <li key={i} className="treatment-item chemical-item">
                                <span className="item-dot chemical-dot"></span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className="treatment-disclaimer">
                ⚠️ Always follow local agricultural guidelines. Consult an agronomist before applying chemicals.
            </div>
        </div>
    );
}
