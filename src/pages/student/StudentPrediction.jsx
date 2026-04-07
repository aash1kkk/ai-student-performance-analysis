import { useAuth } from '../../context/AuthContext';
import { studentRecords } from '../../data/mockData';
import EarlyWarningBanner from '../../components/EarlyWarningBanner';
import CGPALineChart from '../../components/CGPALineChart';
import PredictionCard from '../../components/PredictionCard';
import { FiAlertTriangle, FiCheckCircle } from 'react-icons/fi';
import { useMLPrediction } from '../../hooks/useMLPrediction';
import './StudentPages.css';

export default function StudentPrediction() {
    const { user } = useAuth();
    const data = studentRecords[user?.id] || studentRecords.STU001;
    
    // Abstracted API Request & State Management resolving SRP violation
    const { predictedCGPA, riskLevel, isLoading } = useMLPrediction(data);

    const isAtRisk = predictedCGPA < 6.0;
    const attendanceRisk = data.attendance < 75;
    const cgpaDropping = predictedCGPA < data.currentCGPA;

    if (isLoading) {
        return (
            <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-lg)' }}>
                <div className="page-header">
                    <h1>🔮 Performance Prediction</h1>
                </div>
                <div className="skeleton-box" style={{ height: 60, width: '100%', borderRadius: 8 }}></div>
                <div className="prediction-grid">
                    <div className="prediction-card skeleton-box" style={{ height: 160, borderRadius: 12 }}></div>
                    <div className="prediction-card skeleton-box" style={{ height: 160, borderRadius: 12 }}></div>
                </div>
                <div className="skeleton-box" style={{ height: 250, width: '100%', borderRadius: 12 }}></div>
            </div>
        );
    }

    return (
        <div className="animate-fade-in">
            <div className="page-header">
                <h1>🔮 Performance Prediction</h1>
            </div>

            <EarlyWarningBanner cgpa={predictedCGPA} />

            <div className="prediction-grid animate-fade-in" style={{ animationDelay: '0.1s', animationFillMode: 'both' }}>
                <PredictionCard 
                    title="Projected CGPA (ML)" 
                    value={predictedCGPA} 
                    subtitle={cgpaDropping ? `↓ ${(data.currentCGPA - predictedCGPA).toFixed(2)} from current` : `↑ ${(predictedCGPA - data.currentCGPA).toFixed(2)} from current`}
                    accentColor={isAtRisk ? 'var(--risk-critical)' : 'var(--accent-primary-light)'}
                    gradient={isAtRisk ? 'linear-gradient(90deg, #ff1744, #ff9800)' : 'var(--accent-gradient)'}
                    riskLevel={riskLevel}
                    isPulsing={isAtRisk}
                />
                <PredictionCard 
                    title="Current CGPA" 
                    value={data.currentCGPA} 
                    subtitle={`Semester ${data.currentSemester}`}
                    accentColor="var(--accent-secondary)"
                    gradient="var(--accent-gradient-2)"
                />
            </div>

            {/* Risk Flags */}
            <div className="chart-card animate-fade-in" style={{ marginBottom: 'var(--space-lg)', animationDelay: '0.2s', animationFillMode: 'both' }}>
                <div className="chart-card-header">
                    <span className="chart-card-title">Risk Assessment Flags</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 8, background: isAtRisk ? 'var(--risk-critical-bg)' : 'var(--risk-low-bg)' }}>
                        {isAtRisk ? <FiAlertTriangle color="var(--risk-critical)" /> : <FiCheckCircle color="var(--risk-low)" />}
                        <span style={{ color: isAtRisk ? 'var(--risk-critical)' : 'var(--risk-low)', fontWeight: 500 }}>
                            CGPA {isAtRisk ? 'below' : 'above'} 6.0 threshold
                        </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 8, background: attendanceRisk ? 'var(--risk-high-bg)' : 'var(--risk-low-bg)' }}>
                        {attendanceRisk ? <FiAlertTriangle color="var(--risk-high)" /> : <FiCheckCircle color="var(--risk-low)" />}
                        <span style={{ color: attendanceRisk ? 'var(--risk-high)' : 'var(--risk-low)', fontWeight: 500 }}>
                            Attendance {attendanceRisk ? `below 75% (${data.attendance}%)` : `above 75% (${data.attendance}%)`}
                        </span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 14px', borderRadius: 8, background: data.weakAreas.length > 2 ? 'var(--risk-high-bg)' : data.weakAreas.length > 0 ? 'var(--risk-medium-bg)' : 'var(--risk-low-bg)' }}>
                        {data.weakAreas.length > 2 ? <FiAlertTriangle color="var(--risk-high)" /> : data.weakAreas.length > 0 ? <FiAlertTriangle color="var(--risk-medium)" /> : <FiCheckCircle color="var(--risk-low)" />}
                        <span style={{ color: data.weakAreas.length > 2 ? 'var(--risk-high)' : data.weakAreas.length > 0 ? 'var(--risk-medium)' : 'var(--risk-low)', fontWeight: 500 }}>
                            {data.weakAreas.length} weak area{data.weakAreas.length !== 1 ? 's' : ''} identified
                        </span>
                    </div>
                </div>
            </div>

            {/* CGPA Trajectory */}
            <div className="chart-card animate-fade-in" style={{ animationDelay: '0.3s', animationFillMode: 'both' }}>
                <div className="chart-card-header">
                    <span className="chart-card-title">CGPA Trajectory</span>
                </div>
                <CGPALineChart
                    data={[...data.semesters, { sem: data.currentSemester + 1, cgpa: predictedCGPA, sgpa: predictedCGPA }]}
                    dataKeys={[
                        { key: 'cgpa', name: 'CGPA', color: '#7d5fff' },
                    ]}
                />
                <p style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: 8 }}>
                    Semester {data.currentSemester + 1} shows predicted value
                </p>
            </div>
        </div>
    );
}
