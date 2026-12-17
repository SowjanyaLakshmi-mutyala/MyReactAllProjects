import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
    const navigate = useNavigate();
    const emailInputRef = useRef(null);

    const [credentials, setCredentials] = useState({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState({ type: "", text: "" });
    const [showPassword, setShowPassword] = useState(false);

    // Auto-focus email field & redirect if already logged in
    useEffect(() => {
        if (localStorage.getItem("currentUser")) {
            navigate("/");
        }
        emailInputRef.current?.focus();
    }, [navigate]);

    function handleChange(e) {
        setCredentials({
            ...credentials,
            [e.target.name]: e.target.value
        });
        if (message.text) setMessage({ type: "", text: "" });
    }

    function handleSubmit(e) {
        e.preventDefault();

        const students = JSON.parse(localStorage.getItem("students")) || [];
        const matchedStudent = students.find(
            (s) =>
                s.email.toLowerCase() === credentials.email.trim().toLowerCase() &&
                s.password === credentials.password
        );

        if (!matchedStudent) {
            setMessage({ type: "danger", text: "Invalid email or password!" });
            return;
        }

        localStorage.setItem("currentUser", JSON.stringify(matchedStudent));
        setMessage({ type: "success", text: `Welcome back, ${matchedStudent.name}! Redirecting...` });

        setTimeout(() => navigate("/"), 1000);
    }

    return (
        <div className="login-page">
            <div className="login-card">
                <div className="text-center mb-4">
                    <span className="welcome-badge">WELCOME BACK</span>
                    <h2>Login to StudyMate</h2>
                    <p className="subtitle">Access your courses, tasks, and daily study planner.</p>
                </div>

                {message.text && (
                    <div className={`alert alert-${message.type} py-2`} role="alert">
                        {message.text}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="form-label">Email Address</label>
                        <input
                            ref={emailInputRef}
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="you@example.com"
                            value={credentials.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="mb-4">
                        <label className="form-label">Password</label>
                        <div className="input-group">
                            <input
                                type={showPassword ? "text" : "password"}
                                name="password"
                                className="form-control"
                                placeholder="Enter your password"
                                value={credentials.password}
                                onChange={handleChange}
                                required
                            />
                            <button
                                type="button"
                                className="btn btn-outline-secondary toggle-pass-btn"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="btn login-btn w-100">
                        Sign In →
                    </button>
                </form>

                <p className="register-link">
                    Don't have an account? <Link to="/register">Create Account</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;