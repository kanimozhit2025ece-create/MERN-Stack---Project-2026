import React from 'react';
import './AllIssues.css';

const AllIssues = () => {
    return (
        <div className="all-issues">
            <h1>All Issues</h1>
            <p>View all reported infrastructure issues</p>

            <div className="issue">
                <h3>Road Damage</h3>
                <p>Location: Coimbatore</p>
                <p>Status: Pending</p>
            </div>

            <div className="issue">
                <h3>Water Leakage</h3>
                <p>Location: Ooty</p>
                <p>Status: Resolved</p>
            </div>

            <div className="issue">
                <h3>Street Light Problem</h3>
                <p>Location: Gudalur</p>
                <p>Status: In Progress</p>
            </div>
        </div>
    );
};

export default AllIssues;