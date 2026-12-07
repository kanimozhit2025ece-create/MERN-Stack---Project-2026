
import { Routes, Route } from 'react-router-dom';

import Dashboard from './pages/Dashboard';
import Signup from './auth/Signup';
import Login from './auth/Login';
import DepartmentManagement from './pages/DepartmentManagement';
import IssueCategories from './pages/IssueCategories';
import Settings from './pages/Settings';
import Logout from './auth/Logout';
import AllIssues from './pages/AllIssues';
import PriorityIssues from './pages/PriorityIssues';
import ReportIssue from './pages/ReportIssue';
import TrackComplaints from './pages/TrackComplaints';
import Notifications from './pages/Notifications';
import Profile from './pages/Profile';
import IssueDetails from './pages/IssueDetails';
import IssueApi from './components/IssueApi';
import ProtectedRoute from './auth/ProtectedRoute'
import SocketConnection from './pages/SocketConnection';
const App = () => {
    return (
        <Routes>
            <Route path="/" element={<Signup />} />
            <Route path="/login" element={<Login />} />

              <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/departments" element={<DepartmentManagement />} />
            <Route path="/categories" element={<IssueCategories />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/logout" element={<Logout />} />
            <Route path="/issues" element={<AllIssues />} />
            <Route path="/priority" element={<PriorityIssues />} />
            <Route path="/report" element={<ReportIssue />} />
            <Route path="/track" element={<TrackComplaints />} />
            <Route path="/issue-details" element={<IssueDetails />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/issue-api" element={<IssueApi />} />
            <Route path="/profile" element={<Profile />} />
             <Route path="/socket" element={<SocketConnection />} />
                </Route>
        </Routes>
    );
};

export default App;
