
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const role = localStorage.getItem('role') || 'User';

    return (
        <nav className="navbar">
            <div className="nav-logo">
                <h2>PublicInfra</h2>
            </div>

            {isLoggedIn ? (
                <>
                    <div className="nav-search">
                        <input
                            type="text"
                            placeholder="Search issues..."
                        />
                    </div>

                    <div className="nav-menu">
                        <Link to="/notifications" title="Notifications">
                            🔔
                        </Link>

                        <Link to="/profile" className="nav-user">
                            <div className="user-avatar">U</div>
                            <span>{role}</span>
                        </Link>

                        <Link to="/logout">Logout</Link>
                    </div>
                </>
            ) : (
                <div className="nav-menu">
                    <Link to="/login">Login</Link>
                    <Link to="/">Signup</Link>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
