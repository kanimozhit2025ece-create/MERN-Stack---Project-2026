
import { Link } from 'react-router-dom';

const Navbar = () => {

    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

    return (
        <nav className="navbar">

            <div className="nav-logo">
                <h2>PublicInfra</h2>
            </div>

            <div className="nav-menu">
                {isLoggedIn ? (
                    <>
                        <Link to="/departments">Department Management</Link>
                        <Link to="/categories">Issue Categories</Link>
                        <Link to="/settings">Settings</Link>
                        <Link to="/issue-api">Report Issue</Link>
                        <Link to="/logout">Logout</Link>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/">Signup</Link>
                    </>
                )}
            </div>

            {isLoggedIn && (
                <div className="nav-user">
                    <p>Welcome, User</p>
                    <div className="user-avatar">U</div>
                </div>
            )}

        </nav>
    );
};

export default Navbar;
