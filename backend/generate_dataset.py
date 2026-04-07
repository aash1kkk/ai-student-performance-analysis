import pandas as pd
import numpy as np
import os

def generate_dataset(num_records=1000):
    np.random.seed(42)
    
    # Generate features
    # attendance (50 to 100)
    attendance = np.random.uniform(50, 100, num_records)
    # assignments score (40 to 100)
    assignments = np.random.uniform(40, 100, num_records)
    # current cgpa (4.0 to 10.0)
    current_cgpa = np.random.uniform(4.0, 10.0, num_records)
    
    # Generate target: True CGPA
    # Assume actual current CGPA has a linear relation plus some noise with attendance and assignments
    # predicted_cgpa = 0.5 * current_cgpa + 0.03 * attendance + 0.02 * assignments - 1 + noise
    noise = np.random.normal(0, 0.4, num_records)
    predicted_cgpa = (0.5 * current_cgpa) + (0.03 * attendance) + (0.02 * assignments) - 1.0 + noise
    
    # Clip to valid CGPA bounds
    predicted_cgpa = np.clip(predicted_cgpa, 0.0, 10.0)
    
    # Generate categorical risk level based on predicted CGPA
    # Critical < 5.0, High < 6.0, Medium < 7.5, Low >= 7.5
    risk_level = []
    for cgpa in predicted_cgpa:
        if cgpa < 5.0:
            risk_level.append("Critical")
        elif cgpa < 6.0:
            risk_level.append("High")
        elif cgpa < 7.5:
            risk_level.append("Medium")
        else:
            risk_level.append("Low")
            
    df = pd.DataFrame({
        'attendance': attendance,
        'assignments': assignments,
        'current_cgpa': current_cgpa,
        'target_cgpa': predicted_cgpa,
        'risk_level': risk_level
    })
    
    os.makedirs('data', exist_ok=True)
    df.to_csv('data/student_data.csv', index=False)
    print(f"Generated data/student_data.csv with {num_records} records.")

if __name__ == "__main__":
    generate_dataset()
