import { useState, useEffect } from 'react';
import { fetchStudentMLPrediction } from '../services/api';

export function useMLPrediction(data) {
    const [predictedCGPA, setPredictedCGPA] = useState(data?.predictedCGPA || 0.0);
    const [riskLevel, setRiskLevel] = useState(data?.riskLevel || 'Low');
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;
        
        const fetchPrediction = async () => {
            try {
                setIsLoading(true);
                const avgAssignments = data.semesters.reduce((acc, sem) => acc + sem.assignments, 0) / (data.semesters.length || 1);
                
                const result = await fetchStudentMLPrediction({
                    attendance: data.attendance,
                    assignments: avgAssignments,
                    current_cgpa: data.currentCGPA
                });
                
                if (isMounted) {
                    setPredictedCGPA(result.predictedCGPA);
                    setRiskLevel(result.riskLevel);
                    setError(null);
                }
            } catch (err) {
                if (isMounted) {
                    setError(err.message);
                    console.error("Failed to fetch ML Prediction:", err);
                }
            } finally {
                if (isMounted) setIsLoading(false);
            }
        };

        if (data) {
            fetchPrediction();
        }

        return () => { isMounted = false; };
    }, [data.attendance, data.currentCGPA, data.semesters]);

    return { predictedCGPA, riskLevel, isLoading, error };
}
