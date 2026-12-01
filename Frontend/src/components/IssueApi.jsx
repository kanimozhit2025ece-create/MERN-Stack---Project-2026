
import { Label } from './ui/label';
import { Button } from './ui/button';
import { Input } from './ui/input';
import axios from 'axios';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

import React, { useEffect, useState } from 'react'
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

    const API = `http://localhost:3010/issue/`;

    useEffect(() => {
        fetchApi();
    }, []);

    const fetchApi = async () => {
        const res = await axios.get(API);
        setIssues(res.data);
    }

    const handleChange = (e) => {
        setTitle(e.target.value);
    }

    const handleEdit = (issue) => {
        setTitle(issue.title);
        setCategory(issue.category);
        setLocation(issue.location);
        setPriority(issue.priority);
        setDescription(issue.description);
        setEditing(issue._id);
    }

    const handleDelete = async (id) => {
        await axios.delete(`${API}${id}`);
        fetchApi();
    }

    const handleAddorEdit = async (e) => {
        e.preventDefault();

        if (editing) {
            await axios.put(`${API}${editing}`, {
                title: title,
                category: category,
                location: location,
                priority: priority,
                description: description
            });
        } else {
            await axios.post(API, {
                title: title,
                category: category,
                location: location,
                priority: priority,
                description: description
            });
        }

        fetchApi();
        setEditing(false);
        setTitle("");
        setCategory("");
        setLocation("");
        setPriority("");
        setDescription("");
    }

    const handleStatus = async (issue) => {
        await axios.put(`${API}${issue._id}`, {
            status: issue.status === "Pending" ? "Resolved" : "Pending"
        });
        fetchApi();
    }

   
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
                            <CardAction>
                                <Button onClick={() => handleStatus(issue)}>
                                    {issue.status}
                                </Button>
                            </CardAction>
                        </CardHeader>

                        <CardContent>
                            <p>Category: {issue.category}</p>
                            <p>Location: {issue.location}</p>
                            <p>Priority: {issue.priority}</p>
                            <p>Description: {issue.description}</p>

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
                        </CardContent>
                    </Card>
                ))}

            </main>
        </div>
    </div>
);

}

export default IssueApi
