
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';
import './Notifications.css';

const Notifications = () => {
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        const fetchNotifications = async () => {
            try {
                const response = await axios.get(
                    'http://https://mern-stack-project-2026.onrender.com/notification/',
                    { withCredentials: true }
                );

                setNotifications(response.data);
            }
            catch(err) {
                console.log("Notification Error:", err);
            }
        };

        fetchNotifications();

        const socket = io('http://https://mern-stack-project-2026.onrender.com', {
            withCredentials: true
        });

        socket.on('newIssue', () => {
            console.log("New Issue Received");
            fetchNotifications();
        });

        socket.on('issueStatusUpdated', () => {
            console.log("Status Update Received");
            fetchNotifications();
        });

        return () => {
            socket.disconnect();
        };

    }, []);

    const handleMarkAsRead = async (id) => {
        try {
            await axios.put(
                `http://https://mern-stack-project-2026.onrender.com/notification/${id}/read`,
                {},
                { withCredentials: true }
            );

            setNotifications((prev) =>
                prev.map((item) =>
                    item._id === id
                        ? { ...item, isRead: true }
                        : item
                )
            );
        }
        catch(err) {
            console.log("Mark As Read Error:", err);
        }
    };

    return (
        <div className="notification-page">
            <h1>Notifications</h1>
            <p>View your latest updates and alerts</p>

            {notifications.length === 0 ? (
                <p>No notifications found</p>
            ) : (
                notifications.map((item) => (
                    <div className="notification" key={item._id}>
                        <h3>{item.type}</h3>
                        <p>{item.message}</p>

                        <small>
                            {new Date(item.createdAt).toLocaleString()}
                        </small>

                        {item.isRead ? (
                            <p>Read</p>
                        ) : (
                            <button onClick={() => handleMarkAsRead(item._id)}>
                                Mark as Read
                            </button>
                        )}
                    </div>
                ))
            )}
        </div>
    );
};

export default Notifications;
