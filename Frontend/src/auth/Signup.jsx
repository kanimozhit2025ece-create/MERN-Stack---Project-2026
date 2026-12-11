
import { useState } from 'react';
import axios from 'axios';
import './Signup.css';
import { useNavigate, Link } from 'react-router-dom';

function Signup() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: '',
        role: '',
        password: ''
    });

    const [error, setError] = useState('');

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password.length < 8) {
            setError('Password must contain at least 8 characters');
            return;
        }

        try {
            const res = await axios.post(
                'http://https://mern-stack-project-2026.onrender.com/api/signup',
                {
                    email: formData.email,
                    password: formData.password
                },
                {
                    withCredentials: true
                }
            );

            alert(res.data.message);
            navigate('/login');

        } catch (err) {
    console.log("Signup Error:", err.response?.data || err.message);

    setError(
        err.response?.data?.message || 'Registration Failed'
    );
}
    };

    return (
        <div className="signup-container">
            <div className="signup-card">

                <h1>Create Account</h1>

                <p className="subtitle">
                    Public Infrastructure Issue Prioritization Platform
                </p>

                <form onSubmit={handleSubmit}>

                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <label>User Role</label>
                    <select
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Your Role</option>
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                    </select>

                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="Create password"
                        value={formData.password}
                        onChange={handleChange}
                        minLength={8}
                        required
                    />

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <button type="submit">
                        Create Account
                    </button>

                </form>

                <p className="login-link">
                    Already have an account? <Link to="/login">Login</Link>
                </p>

            </div>
        </div>
    );
}

export default Signup;
