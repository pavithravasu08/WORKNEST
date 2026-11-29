
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Register() {

    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleRegister(event) {

        event.preventDefault();

        setError("");
        setMessage("");

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name.trim() || !email.trim() || !password) {
            setError("Please fill all fields");
            return;
        }

        if (!emailPattern.test(email)) {
            setError("Enter a valid email address");
            return;
        }

        if (password.length < 6) {
            setError("Password must contain at least 6 characters");
            return;
        }

        try {

            setLoading(true);

            const response = await axios.post(
                `${API_URL}/register`,
                {
                    name,
                    email,
                    password
                }
            );

            setMessage(response.data.message);

            setTimeout(() => {
                navigate("/");
            }, 1000);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to connect to server"
            );

        } finally {

            setLoading(false);
        }
    }

    return (

        <div className="page-container">

            <div className="login-card">

                <div className="brand">
                    <div className="brand-icon">W</div>
                    <h1>WORKNEST</h1>
                </div>

                <h2>Create Your Account</h2>

                <p className="subtitle">
                    Start building your workspace today.
                </p>

                <form onSubmit={handleRegister}>

                    <label>Full Name</label>

                    <input
                        type="text"
                        placeholder="Enter your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <label>Email Address</label>

                    <input
                        type="text"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Create a password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    {error && <p className="error-message">{error}</p>}

                    {message && <p className="success-message">{message}</p>}

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? "Creating account..." : "Create Account"}
                    </button>

                </form>

                <p className="register-text">
                    Already have an account? <Link to="/">Sign In</Link>
                </p>

            </div>

        </div>
    );
}

export default Register;
