
import { Routes, Route } from 'react-router-dom';

import Signup from './auth/Signup';
import Login from './auth/Login';
import Logout from './auth/Logout';
import ProtectedRoute from './auth/ProtectedRoute';

import Dashboard from './pages/Dashboard';
import AllIssues from './pages/AllIssues';
import PriorityIssues from './pages/PriorityIssues';
import Notifications from './pages/Notifications';
import IssueDetails from './pages/IssueDetails';
import Analytics from './pages/Analytics';

import IssueApi from './components/IssueApi';
import MainLayout from './layout/MainLayout';
import Profile from './pages/Profile';

const App = () => {
    return (
        <Routes>
            <Route path="/" element={<Signup />} />
            <Route path="/login" element={<Login />} />

            <Route element={<ProtectedRoute />}>
                <Route path="/dashboard" element={
                    <MainLayout>
                        <Dashboard />
                    </MainLayout>
                } />

                <Route path="/logout" element={<Logout />} />

                <Route path="/issues" element={
                    <MainLayout>
                        <AllIssues />
                    </MainLayout>
                } />

                <Route path="/priority" element={
                    <MainLayout>
                        <PriorityIssues />
                    </MainLayout>
                } />

                <Route path="/issue-details" element={
                    <MainLayout>
                        <IssueDetails />
                    </MainLayout>
                } />

                <Route path="/notifications" element={
                    <MainLayout>
                        <Notifications />
                    </MainLayout>
                } />

                <Route path="/issue-api" element={
                    <MainLayout>
                        <IssueApi />
                    </MainLayout>
                } />

                <Route path="/analytics" element={
                    <MainLayout>
                        <Analytics />
                    </MainLayout>
                } />
            </Route>
               <Route path="/profile" element={
           <MainLayout>
               <Profile />
             </MainLayout>
             } />
        </Routes>
    );
};

export default App;
