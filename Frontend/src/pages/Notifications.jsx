
import React from 'react';
import './Notifications.css';

const Notifications = () => {
    return (
        <div className="notification-page">

            <h1>Notifications</h1>
            <p>View your latest updates and alerts</p>

            <div className="notification">
                <h3>Issue Submitted</h3>
                <p>Your road damage complaint has been submitted successfully.</p>
                <small>Today</small>
            </div>

            <div className="notification">
                <h3>Status Updated</h3>
                <p>Your water leakage complaint is now In Progress.</p>
                <small>Yesterday</small>
            </div>

            <div className="notification">
                <h3>Issue Resolved</h3>
                <p>Your street light complaint has been resolved.</p>
                <small>2 days ago</small>
            </div>

        </div>
    );
};

export default Notifications;
