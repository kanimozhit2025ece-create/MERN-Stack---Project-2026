
import React from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Logout.css';

const Logout = () => {

    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await axios.post(
                'http://localhost:3010/api/logout',
                {},
                {
                    withCredentials: true
                }
            );

            localStorage.removeItem('isLoggedIn');

            alert('Logged out successfully');
            navigate('/login');

        } catch (err) {
            console.log(err.response?.data || err.message);
        }
    };

    return (
        <div>
            <h2>Are you sure you want to logout?</h2>
            <button onClick={handleLogout}>Logout</button>
        </div>
    );
};

export default Logout;
