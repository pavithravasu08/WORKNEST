
import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {

    const API_URL = import.meta.env.VITE_API_URL;

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    function validateForm() {

        if (!email || !password) {
            return "Please fill all fields";
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            return "Please enter a valid email";
        }

        if (password.length < 6) {
            return "Password must contain at least 6 characters";
        }

        return "";
    }

    async function handleLogin(event) {

        event.preventDefault();
        setError("");

        const validationError = validateForm();

        if (validationError) {
            setError(validationError);
            return;
        }

        try {

            setLoading(true);

            const response = await axios.post(
                `${API_URL}/login`,
                {
                    email: email,
                    password: password
                }
            );

            localStorage.setItem(
                "worknestUser",
                JSON.stringify(response.data.user)
            );

            navigate("/dashboard");

        } catch (error) {

            console.log("Login Error:", error);

            if (error.response) {
                setError(
                    error.response.data.message || "Login failed"
                );
            } else if (error.request) {
                setError(
                    "Cannot connect to WORKNEST server. Please try again."
                );
            } else {
                setError("Something went wrong. Please try again.");
            }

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

                <p className="tagline">
                    Your workspace. Your possibilities.
                </p>

                <h2>Welcome Back!</h2>

                <p className="subtitle">
                    Sign in to continue your journey.
                </p>

                <form onSubmit={handleLogin}>

                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <label>Password</label>

                    <div className="password-box">

                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button
                            type="button"
                            className="show-password"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>

                    </div>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <button
                        type="submit"
                        className="login-button"
                        disabled={loading}
                    >
                        {loading ? "Signing in..." : "Sign In"}
                    </button>

                </form>

                <p className="register-text">
                    New to WORKNEST? <Link to="/register">Create Account</Link>
                </p>

                <p className="demo-text">
                    Demo: demo@worknest.com / work123
                </p>

            </div>

        </div>
    );
}

export default Login;
