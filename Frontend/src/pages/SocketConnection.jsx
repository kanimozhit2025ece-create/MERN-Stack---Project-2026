
import { useEffect } from 'react';
import { io } from 'socket.io-client';

const SocketConnection = () => {

    useEffect(() => {

        const socket = io(
            'https://mern-stack-project-2026.onrender.com',
            {
                withCredentials: true
            }
        );

        socket.on('connect', () => {
            console.log('Socket Connected:', socket.id);
        });

        socket.on('newIssue', (data) => {
            console.log('New Issue Received:', data);
        });

        socket.on('issueStatusUpdated', (data) => {
            console.log('Issue Status Updated:', data);
        });

        return () => {
            socket.disconnect();
        };

    }, []);

    return null;
};

export default SocketConnection;
