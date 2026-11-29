
import React, { useState } from 'react';
import './ReportIssue.css';

const ReportIssue = () => {

    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [location, setLocation] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        alert('Issue Reported Successfully');

        setTitle('');
        setCategory('');
        setLocation('');
        setDescription('');
    };

    return (
        <div className="report-page">

            <h1>Report an Issue</h1>
            <p>Submit your infrastructure complaint</p>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Issue Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="">Select Category</option>
                    <option>Road Damage</option>
                    <option>Water Leakage</option>
                    <option>Electrical</option>
                    <option>Sanitation</option>
                </select>

                <input
                    type="text"
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                />

                <textarea
                    placeholder="Describe the issue"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <button type="submit">Submit Issue</button>

            </form>

        </div>
    );
};

export default ReportIssue;
