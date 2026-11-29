
import React from 'react';
import './PriorityIssues.css';

const PriorityIssues = () => {
    return (
        <div className="priority-page">
            <h1>Priority Issues</h1>
            <p>View high priority infrastructure issues</p>

            <div className="priority-issue">
                <h3>Road Damage</h3>
                <p>Location: Coimbatore</p>
                <p>Priority: High</p>
                <p>Status: Pending</p>
            </div>

            <div className="priority-issue">
                <h3>Water Leakage</h3>
                <p>Location: Ooty</p>
                <p>Priority: High</p>
                <p>Status: In Progress</p>
            </div>
        </div>
    );
};

export default PriorityIssues;
