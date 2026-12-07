
import React, { useEffect, useState } from 'react';
import { io } from 'socket.io-client';

const SocketConnection = () => {

    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([]);
    const [notifications, setNotifications] = useState([]);
    const [statusNotifications, setStatusNotifications] = useState([]);
    const [connected, setConnected] = useState(false);
    const [socket, setSocket] = useState(null);

    useEffect(() => {

        const newSocket = io('http://localhost:3010', {
            withCredentials: true
        });

        setSocket(newSocket);

        newSocket.on('connect', () => {
            console.log("Server Connected:", newSocket.id);
            setConnected(true);
        });

        // Receive chat messages
        newSocket.on('receiveMessage', (data) => {
            console.log("Receive Message:", data);
            setMessages((prev) => [...prev, data]);
        });

        // Receive new issue notifications (Admin)
        newSocket.on('newIssue', (data) => {
            console.log("New Issue Notification:", data);

            setNotifications((prev) => [...prev, data]);
        });

        // Receive issue status update notifications (User)
        newSocket.on('issueStatusUpdated', (data) => {
            console.log("Status Update Notification:", data);

            setStatusNotifications((prev) => [...prev, data]);
        });

        newSocket.on('connect_error', (err) => {
            console.log("Connection Error:", err.message);
            setConnected(false);
        });

        newSocket.on('disconnect', () => {
            console.log("User Disconnected");
            setConnected(false);
        });

        return () => {
            newSocket.disconnect();
        };

    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (socket && message.trim()) {
            socket.emit('sendMessage', message);
            console.log("Message Send:", message);
            setMessage('');
        }
    };

    return (
        <div>
            <h2>Socket Connection</h2>

            <p>
                Status: {connected ? "Connected" : "Disconnected"}
            </p>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Enter message"
                />

                <button type="submit">Send</button>
            </form>

            <h3>Received Messages</h3>

            {messages.map((item, index) => (
                <p key={index}>
                    {item.message}
                </p>
            ))}

            <hr />

            <h3>Issue Notifications</h3>

            {notifications.map((item, index) => (
                <div key={index}>
                    <p>{item.message}</p>
                    <p>Title: {item.issue.title}</p>
                    <p>Category: {item.issue.category}</p>
                    <p>Location: {item.issue.location}</p>
                </div>
            ))}

            <hr />

            <h3>Status Update Notifications</h3>

            {statusNotifications.map((item, index) => (
                <div key={index}>
                    <p>{item.message}</p>
                    <p>Issue: {item.issue.title}</p>
                    <p>Status: {item.issue.status}</p>
                </div>
            ))}

        </div>
    );
};

export default SocketConnection;
