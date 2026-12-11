
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import SocketConnection from '../pages/SocketConnection';
import './MainLayout.css';

const MainLayout = ({ children }) => {
    return (
        <div className="main-layout">
            <SocketConnection />

            <Navbar />

            <div className="layout-body">
                <Sidebar />

                <main className="main-content">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
