
import React from 'react';
import './TrackComplaints.css';

const TrackComplaints = () => {
    return (
        <div className="track-page">

            <h1>Track Complaints</h1>
            <p>Check the status of your reported complaints</p>

            <div className="complaint">
                <h3>Road Damage</h3>
                <p>Complaint ID: 101</p>
                <p>Location: Coimbatore</p>
                <p>Status: Pending</p>
            </div>

            <div className="complaint">
                <h3>Water Leakage</h3>
                <p>Complaint ID: 102</p>
                <p>Location: Ooty</p>
                <p>Status: In Progress</p>
            </div>

            <div className="complaint">
                <h3>Street Light Problem</h3>
                <p>Complaint ID: 103</p>
                <p>Location: Gudalur</p>
                <p>Status: Resolved</p>
            </div>

        </div>
    );
};

export default TrackComplaints;
