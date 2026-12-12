
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import './IssueDetails.css';

const IssueDetails = () => {

    const location = useLocation();
    const navigate = useNavigate();

    const issue = location.state;

    if (!issue) {
        return (
            <div className="details-page">
                <h2>Issue details not found</h2>
                <button onClick={() => navigate('/issues')}>
                    Back to All Issues
                </button>
            </div>
        );
    }

    return (
        <div className="details-page">

            <h1>Issue Details</h1>

            <div className="details-card">

                <h2>{issue.title}</h2>

                <p>Issue ID: {issue?._id || issue?.id || 'ID Not Available'}</p>
                <p>Location: {issue.location}</p>
                <p>Category: {issue.category}</p>
                <p>Priority: {issue.priority}</p>
                <p>Status: {issue.status}</p>
                <p>Description: {issue.description}</p>

                <button onClick={() => navigate('/issues')}>
                    Back to All Issues
                </button>

            </div>

        </div>
    );
};

export default IssueDetails;
