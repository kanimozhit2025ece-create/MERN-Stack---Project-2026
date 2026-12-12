
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Chart } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    BarController,
    ArcElement,
    DoughnutController,
    Title,
    Tooltip,
    Legend
} from 'chart.js';
import './Analytics.css';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    BarController,
    ArcElement,
    DoughnutController,
    Title,
    Tooltip,
    Legend
);
const Analytics = () => {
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
                    'Analytics Error:',
                    err.response?.data || err.message
                );
            } finally {
                setLoading(false);
            }
        };

        fetchIssues();
    }, []);

    const countBy = (field, values) =>
        values.map(value =>
            issues.filter(issue => issue[field] === value).length
        );

    const categories = [
        ...new Set(issues.map(issue => issue.category))
    ];

    const statusData = {
        labels: ['Pending', 'In Progress', 'Resolved'],
        datasets: [{
            label: 'Issues by Status',
            data: countBy('status', ['Pending', 'In Progress', 'Resolved']),
            backgroundColor: ['#f59e0b', '#3b82f6', '#22c55e']
        }]
    };

    const priorityData = {
        labels: ['High', 'Medium', 'Low'],
        datasets: [{
            label: 'Issues by Priority',
            data: countBy('priority', ['High', 'Medium', 'Low']),
            backgroundColor: ['#ef4444', '#f59e0b', '#22c55e']
        }]
    };

    const categoryData = {
        labels: categories,
        datasets: [{
            label: 'Issues by Category',
            data: countBy('category', categories),
            backgroundColor: [
                '#6366f1',
                '#06b6d4',
                '#f59e0b',
                '#22c55e',
                '#ec4899'
            ]
        }]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false
    };

    if (loading) {
        return <h2>Loading Analytics...</h2>;
    }

    return (
        <div className="analytics-page">

            <h1>Analytics & Reports</h1>
            <p>Infrastructure Issue Analysis</p>

            <div className="analytics-stats">

                <div className="analytics-card">
                    <h3>Total Issues</h3>
                    <h2>{issues.length}</h2>
                </div>

                <div className="analytics-card">
                    <h3>Pending</h3>
                    <h2>{countBy('status', ['Pending'])[0]}</h2>
                </div>

                <div className="analytics-card">
                    <h3>In Progress</h3>
                    <h2>{countBy('status', ['In Progress'])[0]}</h2>
                </div>

                <div className="analytics-card">
                    <h3>Resolved</h3>
                    <h2>{countBy('status', ['Resolved'])[0]}</h2>
                </div>

            </div>

            <div className="analytics-charts">

                <div className="analytics-chart">
                    <h2>Issues by Status</h2>
                    <div className="chart-container">
                        <Chart
                            type="bar"
                            data={statusData}
                            options={chartOptions}
                        />
                    </div>
                </div>

                <div className="analytics-chart">
                    <h2>Issues by Priority</h2>
                    <div className="chart-container">
                        <Chart
                            type="doughnut"
                            data={priorityData}
                            options={chartOptions}
                        />
                    </div>
                </div>

                <div className="analytics-chart">
                    <h2>Issues by Category</h2>
                    <div className="chart-container">
                        <Chart
                            type="bar"
                            data={categoryData}
                            options={chartOptions}
                        />
                    </div>
                </div>

            </div>

        </div>
    );
};

export default Analytics;
