
import { useNavigate } from "react-router-dom";

function Dashboard() {

    const navigate = useNavigate();

    const user = JSON.parse(
        localStorage.getItem("worknestUser") || "null"
    );

    function handleLogout() {

        localStorage.removeItem("worknestUser");

        navigate("/");
    }

    if (!user) {
        return null;
    }

    return (

        <div className="dashboard-container">

            <nav className="navbar">

                <div className="brand">
                    <div className="brand-icon">W</div>
                    <h1>WORKNEST</h1>
                </div>

                <button onClick={handleLogout} className="logout-button">
                    Logout
                </button>

            </nav>

            <div className="dashboard-content">

                <p className="welcome-label">
                    YOUR PERSONAL WORKSPACE
                </p>

                <h2>Welcome, {user.name}! 👋</h2>

                <p className="dashboard-description">
                    Great things happen when you have the right space
                    to grow. Welcome to your WORKNEST.
                </p>

                <div className="dashboard-grid">

                    <div className="dashboard-box">
                        <span>🚀</span>
                        <h3>Getting Started</h3>
                        <p>Your journey starts here.</p>
                    </div>

                    <div className="dashboard-box">
                        <span>🎯</span>
                        <h3>Your Goals</h3>
                        <p>Stay focused on your next milestone.</p>
                    </div>

                    <div className="dashboard-box">
                        <span>💡</span>
                        <h3>New Ideas</h3>
                        <p>Make room for creative thinking.</p>
                    </div>

                </div>

                <p className="user-email">
                    Logged in as: {user.email}
                </p>

            </div>

        </div>
    );
}

export default Dashboard;
