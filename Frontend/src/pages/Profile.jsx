
import React from 'react';
import { Link } from 'react-router-dom';
import './Profile.css';

const Profile = () => {
    const email = localStorage.getItem('email') || 'Email not available';
    const role = localStorage.getItem('role') || 'User';

    return (
        <div className="profile-page">

            <h1>My Profile</h1>
            <p>View your account information</p>

            <div className="profile-card">

                <div className="profile-avatar">
                    {email.charAt(0).toUpperCase()}
                </div>

                <h2>{email}</h2>
                <span className="profile-role">{role}</span>

                <div className="profile-details">

                    <div className="profile-detail">
                        <label>Email Address</label>
                        <p>{email}</p>
                    </div>

                    <div className="profile-detail">
                        <label>Account Role</label>
                        <p>{role}</p>
                    </div>

                    <div className="profile-detail">
                        <label>Account Status</label>
                        <p>Active</p>
                    </div>

                </div>

                <Link to="/dashboard" className="profile-back">
                    Back to Dashboard
                </Link>

            </div>
        </div>
    );
};

export default Profile;
