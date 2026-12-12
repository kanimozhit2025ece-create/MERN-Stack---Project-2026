
import React, { useState } from 'react';
import axios from 'axios';
import '../pages/ReportIssue.css';
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';


const IssueApi = () => {

    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [location, setLocation] = useState("");
    const [priority, setPriority] = useState("");
    const [description, setDescription] = useState("");
    const [message, setMessage] = useState("");

    const API = 'https://mern-stack-project-2026.onrender.com/issue/';

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await axios.post(API, {
                title,
                category,
                location,
                priority,
                description
            }, {
                withCredentials: true
            });

            setMessage("Issue reported successfully!");

            setTitle("");
            setCategory("");
            setLocation("");
            setPriority("");
            setDescription("");

        } catch (err) {
            console.log(err.response?.data || err.message);
            setMessage(
                err.response?.data?.message || "Failed to report issue"
            );
        }
    };

    return (
        <div className="report-page">

            <div className="dashboard-heading">
                <h1>Report an Issue</h1>
                <p>Report Public Infrastructure Issues</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Issue Details</CardTitle>
                </CardHeader>

                <CardContent>
                    <form onSubmit={handleSubmit}>

                        <Label>Title:</Label>
                        <Input
                            type="text"
                            placeholder="Enter Issue Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />

                        <Label>Category:</Label>
                        <Input
                            type="text"
                            placeholder="Enter Category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                        />

                        <Label>Location:</Label>
                        <Input
                            type="text"
                            placeholder="Enter Location"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            required
                        />

                        <Label>Priority:</Label>
                        <Input
                            type="text"
                            placeholder="Enter Priority"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                            required
                        />

                        <Label>Description:</Label>
                        <Input
                            type="text"
                            placeholder="Enter Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />

                        <Button type="submit" variant="destructive">
                            Submit Issue
                        </Button>

                    </form>

                    {message && <p>{message}</p>}

                </CardContent>
            </Card>

        </div>
    );
};

export default IssueApi;
