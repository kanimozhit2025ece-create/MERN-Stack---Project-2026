
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './AllIssues.css';

const AllIssues = () => {

    const navigate = useNavigate();

    const issues = [
        {
            id: 1,
            title: 'Road Damage',
            location: 'Coimbatore',
            category: 'Road',
            priority: 'High',
            status: 'Pending',
            description: 'Road is damaged and needs immediate repair.'
        },
        {
            id: 2,
            title: 'Water Leakage',
            location: 'Gudalur',
            category: 'Water Supply',
            priority: 'Medium',
            status: 'In Progress',
            description: 'Water is leaking from the main supply pipe.'
        },
        {
            id: 3,
            title: 'Street Light Failure',
            location: 'Ooty',
            category: 'Electricity',
            priority: 'Low',
            status: 'Resolved',
            description: 'Street light is not working properly.'
        },
        {
            id: 4,
            title: 'Insufficient Water-Supply',
            location: 'Chennai',
            category: 'Water Supply',
            priority: 'High',
            status: 'Pending',
            description: 'Residents are facing water shortage.'
        }
    ];

    return (
        <div className="all-issues">

            <h1>All Issues</h1>

            <div className="issue-container">

                {issues.map((issue) => (
                    <div className="issue" key={issue.id}>

                        <h3>{issue.title}</h3>
                        <p>Location: {issue.location}</p>
                        <p>Category: {issue.category}</p>
                        <p>Status: {issue.status}</p>

                        <button onClick={() =>
                            navigate('/issue-details', { state: issue })
                        }>
                            View Details
                        </button>

                    </div>
                ))}

            </div>

        </div>
    );
};

export default AllIssues;
