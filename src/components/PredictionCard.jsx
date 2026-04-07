import RiskBadge from './RiskBadge';

export default function PredictionCard({ 
    title, 
    value, 
    subtitle, 
    accentColor, 
    gradient, 
    riskLevel,
    isPulsing = false
}) {
    return (
        <div 
            className={`prediction-card ${isPulsing ? 'pulsing-border-critical' : ''}`}
            style={{ 
                '--card-accent': accentColor, 
                transition: 'transform 0.4s ease, box-shadow 0.4s ease' 
            }}
        >
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: gradient }} />
            
            <div className="prediction-label">{title}</div>
            
            <div className="prediction-cgpa-value" style={{ color: accentColor }}>
                {Number(value).toFixed(2)}
            </div>
            
            <div className="prediction-subtitle">
                {subtitle}
            </div>
            
            {riskLevel && (
                <div style={{ marginTop: 16 }}>
                    <RiskBadge level={riskLevel} />
                </div>
            )}
        </div>
    );
}
