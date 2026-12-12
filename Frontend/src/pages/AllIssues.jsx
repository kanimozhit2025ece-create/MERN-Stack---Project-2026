
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './AllIssues.css';

const AllIssues = () => {

    const navigate = useNavigate();

    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);

    const API = 'https://mern-stack-project-2026.onrender.com/issue/';

    const role = localStorage.getItem('role');
    const isAdmin = role === 'admin';

    const fetchIssues = async () => {
        try {
            const res = await axios.get(API, {
                withCredentials: true
            });

            setIssues(res.data);

        } catch (err) {
            console.log("Issue Fetch Error:", err.response?.data || err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchIssues();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this issue?");

        if (!confirmDelete) return;

        try {
            await axios.delete(`${API}${id}`, {
                withCredentials: true
            });

            fetchIssues();

        } catch (err) {
            console.log("Delete Error:", err.response?.data || err.message);
        }
    };

    const handleStatus = async (issue) => {
        const newStatus =
            issue.status === "Pending" ? "In Progress" :
            issue.status === "In Progress" ? "Resolved" :
            "Pending";

        try {
            await axios.put(`${API}${issue._id}`, {
                status: newStatus
            }, {
                withCredentials: true
            });

            fetchIssues();

        } catch (err) {
            console.log("Status Update Error:", err.response?.data || err.message);
        }
    };

    if (loading) {
        return <h2>Loading Issues...</h2>;
    }

    return (
        <div className="all-issues">

            <h1>All Issues</h1>
            <p>View reported infrastructure issues</p>

            {issues.length === 0 ? (
                <p>No issues found.</p>
            ) : (
                <div className="issue-container">

                    {issues.map((issue) => (
                        <div className="issue" key={issue._id}>

                            <h3>{issue.title}</h3>

                            <p>Location: {issue.location}</p>
                            <p>Category: {issue.category}</p>
                            <p>Priority: {issue.priority}</p>
                            <p>Status: {issue.status}</p>

                            <button onClick={() =>
                                navigate('/issue-details', {
                                    state: {
                                        ...issue,
                                        _id: issue._id
                                    }
                                })
                            }>
                                View Details
                            </button>

                            {isAdmin && (
                                <>
                                    <button onClick={() => handleStatus(issue)}>
                                        Update Status
                                    </button>

                                    <button onClick={() => handleDelete(issue._id)}>
                                        Delete
                                    </button>
                                </>
                            )}

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
};

export default AllIssues;
