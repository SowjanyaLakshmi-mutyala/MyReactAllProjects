import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
    const navigate = useNavigate();

    const [student, setStudent] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        qualification: "",
        learningField: ""
    });

    function handleData(e) {
        const { name, value } = e.target;
        setStudent((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        const trimmedEmail = student.email.trim().toLowerCase();

        if (student.password !== student.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        const existingRaw = localStorage.getItem("students");
        let students = [];

        try {
            students = existingRaw ? JSON.parse(existingRaw) : [];
            if (!Array.isArray(students)) {
                students = [];
            }
        } catch {
            students = [];
        }

        const alreadyExists = students.some(
            (s) => (s.email || "").trim().toLowerCase() === trimmedEmail
        );

        if (alreadyExists) {
            alert("An account with this email already exists!");
            return;
        }

        const { confirmPassword, ...studentToSave } = student;
        const newStudent = {
            ...studentToSave,
            name: student.name.trim(),
            email: trimmedEmail
        };

        students.push(newStudent);
        localStorage.setItem("students", JSON.stringify(students));

        alert("Registration Successful!");
        navigate("/login");
    }

    return (
        <div className="register-bg">
            <div className="container">
              <div className="row align-items-center justify-content-center min-vh-100 py-4">
                    <div className="col-lg-5 col-md-8 col-11">
                        <div className="register-card mx-auto">
                            <h3 className="text-center fw-bold text-primary">
                                Create Account
                            </h3>

                            <p className="text-center text-dark mb-3">
                               Start your learning journey with us!
                            </p>

                            <form onSubmit={handleSubmit}>
                                <div className="row">
                                    <div className="col-md-6 mb-2">
                                        <label className="form-label">Full Name</label>
                                        <input
                                            type="text"
                                            className="form-control"
                                            placeholder="Enter your name"
                                            name="name"
                                            value={student.name}
                                            onChange={handleData}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-2">
                                        <label className="form-label">Email</label>
                                        <input
                                            type="email"
                                            className="form-control"
                                            placeholder="Enter email"
                                            name="email"
                                            value={student.email}
                                            onChange={handleData}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-2">
                                        <label className="form-label">Password</label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            placeholder="Create password"
                                            name="password"
                                            value={student.password}
                                            onChange={handleData}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-2">
                                        <label className="form-label">Confirm Password</label>
                                        <input
                                            type="password"
                                            className="form-control"
                                            placeholder="Confirm password"
                                            name="confirmPassword"
                                            value={student.confirmPassword}
                                            onChange={handleData}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-2">
                                        <label className="form-label">Qualification</label>
                                        <select
                                            className="form-select"
                                            name="qualification"
                                            value={student.qualification}
                                            onChange={handleData}
                                            required
                                        >
                                            <option value="">Select</option>
                                            <option value="B.Tech">B.Tech</option>
                                            <option value="Degree">Degree</option>
                                            <option value="Intermediate">Intermediate</option>
                                            <option value="Diploma">Diploma</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>

                                    <div className="col-md-6 mb-2">
                                        <label className="form-label">Learning Field</label>
                                        <select
                                            className="form-select"
                                            name="learningField"
                                            value={student.learningField}
                                            onChange={handleData}
                                            required
                                        >
                                            <option value="">Select</option>
                                            <option value="Computer Science">Computer Science</option>
                                            <option value="Electronics And Communication Engineering">
                                                Electronics And Communication Engineering
                                            </option>
                                            <option value="Mechanical">Mechanical</option>
                                            <option value="Business">Business</option>
                                            <option value="Other">Other</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="form-check my-3">
                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        id="terms"
                                        required
                                    />
                                    <label htmlFor="terms" className="form-check-label">
                                        I agree to the Terms and Conditions
                                    </label>
                                </div>

                                <button type="submit" className="btn btn-primary w-100 register-btn">
                                    Create Account
                                </button>
                            </form>

                            <p className="text-center mt-3 mb-0">
                                Already have an account?{" "}
                                <Link to="/login" className="fw-bold text-primary">
                                    Login
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Register;