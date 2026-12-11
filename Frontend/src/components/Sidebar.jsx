
import { Link } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <h3>MAIN MENU</h3>

            <ul>
                <li>
                    <Link to="/dashboard">Dashboard</Link>
                </li>

                <li>
                    <Link to="/issue-api">Report Issue</Link>
                </li>

                <li>
                    <Link to="/issues">All Issues</Link>
                </li>

                <li>
                    <Link to="/priority">Priority Issues</Link>
                </li>

                <li>
                    <Link to="/analytics">Analytics & Reports</Link>
                </li>
            </ul>
        </aside>
    );
};

export default Sidebar;
