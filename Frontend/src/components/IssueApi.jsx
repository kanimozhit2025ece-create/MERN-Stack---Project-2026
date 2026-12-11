
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Input } from './ui/input';
import axios from 'axios';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

import React, { useEffect, useState } from 'react';
import {
    Card,
    CardAction,
    CardContent,
    CardHeader,
    CardTitle
} from './ui/card';

const IssueApi = () => {
    const [issues, setIssues] = useState([]);
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [location, setLocation] = useState("");
    const [priority, setPriority] = useState("");
    const [description, setDescription] = useState("");
    const [editing, setEditing] = useState(false);

    const API = `http://https://mern-stack-project-2026.onrender.com/issue/`;

    const role = localStorage.getItem('role');
    const isAdmin = role === 'admin';

    useEffect(() => {
        fetchApi();
    }, []);

    const fetchApi = async () => {
        try {
            const res = await axios.get(API, {
                withCredentials: true
            });
            setIssues(res.data);
        } catch (err) {
            console.log(err.response?.data || err.message);
        }
    };

    const handleChange = (e) => {
        setTitle(e.target.value);
    };

    const handleEdit = (issue) => {
        setTitle(issue.title);
        setCategory(issue.category);
        setLocation(issue.location);
        setPriority(issue.priority);
        setDescription(issue.description);
        setEditing(issue._id);
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`${API}${id}`, {
                withCredentials: true
            });
            fetchApi();
        } catch (err) {
            console.log(err.response?.data || err.message);
        }
    };

    const handleAddorEdit = async (e) => {
        e.preventDefault();

        try {
            if (editing) {
                await axios.put(`${API}${editing}`, {
                    title: title,
                    category: category,
                    location: location,
                    priority: priority,
                    description: description
                }, {
                    withCredentials: true
                });
            } else {
                await axios.post(API, {
                    title: title,
                    category: category,
                    location: location,
                    priority: priority,
                    description: description
                }, {
                    withCredentials: true
                });
            }

            fetchApi();
            setEditing(false);
            setTitle("");
            setCategory("");
            setLocation("");
            setPriority("");
            setDescription("");
        } catch (err) {
            console.log(err.response?.data || err.message);
        }
    };

    const handleStatus = async (issue) => {
        try {
            await axios.put(`${API}${issue._id}`, {
                status: issue.status === "Pending" ? "Resolved" : "Pending"
            }, {
                withCredentials: true
            });

            fetchApi();
        } catch (err) {
            console.log(err.response?.data || err.message);
        }
    };

    return (
        <div className="dashboard">
            <Navbar />

            <div className="dashboard-layout">
                <Sidebar />

                <main className="dashboard-main">

                    <div className="dashboard-heading">
                        <h1>Report an Issue</h1>
                        <p>Report Public Infrastructure Issues</p>
                    </div>

                    <form onSubmit={handleAddorEdit}>
                        <Label>Title:</Label>
                        <Input
                            type="text"
                            placeholder="Enter Issue Title"
                            value={title}
                            onChange={handleChange}
                        />

                        <Label>Category:</Label>
                        <Input
                            type="text"
                            placeholder="Enter Category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                        />

                        <Label>Location:</Label>
                        <Input
                            type="text"
                            placeholder="Enter Location"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                        />

                        <Label>Priority:</Label>
                        <Input
                            type="text"
                            placeholder="Enter Priority"
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                        />

                        <Label>Description:</Label>
                        <Input
                            type="text"
                            placeholder="Enter Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />

                        <Button type="submit" variant="destructive">
                            {editing ? "Update" : "Add"}
                        </Button>
                    </form>

                    {issues.map((issue) => (
                        <Card key={issue._id}>
                            <CardHeader>
                                <CardTitle>{issue.title}</CardTitle>

                                {isAdmin && (
                                    <CardAction>
                                        <Button onClick={() => handleStatus(issue)}>
                                            {issue.status}
                                        </Button>
                                    </CardAction>
                                )}
                            </CardHeader>

                            <CardContent>
                                <p>Category: {issue.category}</p>
                                <p>Location: {issue.location}</p>
                                <p>Priority: {issue.priority}</p>
                                <p>Description: {issue.description}</p>

                                {isAdmin && (
                                    <>
                                        <Button
                                            variant="outline"
                                            onClick={() => handleEdit(issue)}
                                        >
                                            Edit ✏️
                                        </Button>

                                        <Button
                                            variant="destructive"
                                            onClick={() => handleDelete(issue._id)}
                                        >
                                            Delete 🗑️
                                        </Button>
                                    </>
                                )}
                            </CardContent>
                        </Card>
                    ))}

                </main>
            </div>
        </div>
    );
};

export default IssueApi;
