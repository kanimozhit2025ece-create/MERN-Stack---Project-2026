
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './PriorityIssues.css';

const PriorityIssues = () => {

    const [issues, setIssues] = useState([]);
    const [search, setSearch] = useState('');
    const [priority, setPriority] = useState('All');
    const [loading, setLoading] = useState(true);

    useEffect(() => {

        const fetchIssues = async () => {
            try {
                const response = await axios.get(
                    'http://https://mern-stack-project-2026.onrender.com/issue/',
                    {
                        withCredentials: true
                    }
                );

                setIssues(response.data);
            }
            catch (err) {
                console.log("Error fetching issues:", err);
            }
            finally {
                setLoading(false);
            }
        };

        fetchIssues();

    }, []);

    const priorityOrder = {
        high: 1,
        medium: 2,
        low: 3
    };

    const filteredIssues = issues
        .filter((issue) => {
            const matchSearch = issue.title
                ?.toLowerCase()
                .includes(search.toLowerCase());

            const matchPriority =
                priority === 'All' ||
                issue.priority?.toLowerCase() === priority.toLowerCase();

            return matchSearch && matchPriority;
        })
        .sort((a, b) => {
            return (
                (priorityOrder[a.priority?.toLowerCase()] || 4) -
                (priorityOrder[b.priority?.toLowerCase()] || 4)
            );
        });

    return (
        <div className="priority-page">

            <h1>Priority Issues</h1>
            <p>View infrastructure issues based on priority</p>

            <input
                type="text"
                placeholder="Search issue..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
            >
                <option value="All">All Priorities</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
            </select>

            {loading ? (
                <p>Loading issues...</p>
            ) : filteredIssues.length === 0 ? (
                <p>No issues found.</p>
            ) : (
                filteredIssues.map((issue) => (
                    <div className="priority-issue" key={issue._id}>

                        <h3>{issue.title}</h3>

                        <p>Category: {issue.category}</p>
                        <p>Location: {issue.location}</p>
                        <p>Priority: {issue.priority}</p>
                        <p>Status: {issue.status}</p>

                    </div>
                ))
            )}

        </div>
    );
};

export default PriorityIssues;
