
import React, { useState } from 'react';
import './Profile.css';

const Profile = () => {

    const [name, setName] = useState('Kanimozhi');
    const [email, setEmail] = useState('kani@gmail.com');
    const [department, setDepartment] = useState('ECE');

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Profile Updated Successfully');
    };

    return (
        <div className="profile-page">

            <h1>My Profile</h1>
            <p>View and update your profile details</p>

            <form onSubmit={handleSubmit}>

                <label>Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <label>Email</label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <label>Department</label>
                <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                />

                <button type="submit">Update Profile</button>

            </form>

        </div>
    );
};

export default Profile;
