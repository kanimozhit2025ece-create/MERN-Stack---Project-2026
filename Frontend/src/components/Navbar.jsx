
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const role = localStorage.getItem('role') || 'User';
    const email = localStorage.getItem('email') || '';

    return (
        <nav className="navbar">

            <div className="nav-logo">
                <h1>PublicInfra</h1>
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
                            <div className="user-avatar">
                                {email.charAt(0).toUpperCase() || 'U'}
                            </div>

                            <div className="nav-user-details">
                                <span className="nav-user-email">
                                    {email}
                                </span>

                                <span className="nav-user-role">
                                    {role}
                                </span>
                            </div>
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
