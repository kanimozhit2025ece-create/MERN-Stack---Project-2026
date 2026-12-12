
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                'https://mern-stack-project-2026.onrender.com/api/login',
                {
                    email: email,
                    password: password
                },
                {
                    withCredentials: true
                }
            );

            setMessage(res.data.message);

          localStorage.setItem('role', res.data.user.role);
localStorage.setItem('email', res.data.user.email);
localStorage.setItem('isLoggedIn', 'true');
            navigate('/dashboard');

        } catch (err) {
            setMessage(
                err.response?.data?.message || "Login Failed"
            );
        }
    };

    return (
        <div className="login-container">
            <h1>Login</h1>
            <p>Public Infrastructure Issue Prioritization Platform</p>

            <form onSubmit={handleLogin}>
                <label>Email Address</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">Login</button>
            </form>

            <p>{message}</p>

            <p>
                Don't have an account? <Link to="/">Sign Up</Link>
            </p>
        </div>
    );
};

export default Login;
