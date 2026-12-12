
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import SystemBanner from '../components/SystemBanner';
import IssueCard from '../components/IssueCard';
import './Dashboard.css';

const Dashboard = () => {

    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);

    const API = 'https://mern-stack-project-2026.onrender.com/issue/';

    useEffect(() => {
        const fetchIssues = async () => {
            try {
                const res = await axios.get(API, {
                    withCredentials: true
                });

                setIssues(res.data);
            } catch (err) {
                console.log(
                    'Dashboard Fetch Error:',
                    err.response?.data || err.message
                );
            } finally {
                setLoading(false);
            }
        };

        fetchIssues();
    }, []);

    const totalIssues = issues.length;

    const pendingIssues = issues.filter(
        issue => issue.status === 'Pending'
    ).length;

    const inProgressIssues = issues.filter(
        issue => issue.status === 'In Progress'
    ).length;

    const resolvedIssues = issues.filter(
        issue => issue.status === 'Resolved'
    ).length;

    const recentIssues = [...issues]
        .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
        .slice(0, 4);

    return (
        <div className="dashboard">

            <main className="dashboard-main">

                <div className="dashboard-heading">
                    <h1>Dashboard</h1>
                    <p>Public Infrastructure Issue Overview</p>
                </div>

                <SystemBanner />

                <div className="stats-container">

                    <div className="stat-card">
                        <h3>Total Issues</h3>
                        <h2>{loading ? '...' : totalIssues}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Pending Issues</h3>
                        <h2>{loading ? '...' : pendingIssues}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>In Progress</h3>
                        <h2>{loading ? '...' : inProgressIssues}</h2>
                    </div>

                    <div className="stat-card">
                        <h3>Resolved Issues</h3>
                        <h2>{loading ? '...' : resolvedIssues}</h2>
                    </div>

                </div>

                <h2 className="section-title">
                    Recent Infrastructure Issues
                </h2>

                {loading ? (
                    <p>Loading issues...</p>
                ) : recentIssues.length === 0 ? (
                    <p>No issues found.</p>
                ) : (
                    <div className="issues-container">
                        {recentIssues.map((issue) => (
                            <IssueCard
                                key={issue._id}
                                title={issue.title}
                                location={issue.location}
                                category={issue.category}
                                priority={issue.priority}
                                status={issue.status}
                            />
                        ))}
                    </div>
                )}

            </main>

        </div>
    );
};

export default Dashboard;
