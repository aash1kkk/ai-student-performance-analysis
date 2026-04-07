const ML_API_BASE = 'http://localhost:8001';

export const fetchStudentMLPrediction = async ({ attendance, assignments, current_cgpa }) => {
    const response = await fetch(`${ML_API_BASE}/predict`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ attendance, assignments, current_cgpa })
    });
    
    if (!response.ok) {
        throw new Error('Failed to fetch ML prediction');
    }
    
    return response.json();
};
