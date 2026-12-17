import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./MyProfile.css";

function MyProfile() {
    const navigate = useNavigate();

    const [profile, setProfile] = useState({
        name: "",
        email: "",
        qualification: "",
        learningField: ""
    });

    const [savedMessage, setSavedMessage] = useState("");

    useEffect(() => {
        const rawUser = localStorage.getItem("currentUser");
        if (!rawUser) {
            navigate("/login");
            return;
        }

        try {
            const parsedUser = JSON.parse(rawUser);
            setProfile({
                name: parsedUser.name || "",
                email: parsedUser.email || "",
                qualification: parsedUser.qualification || "",
                learningField: parsedUser.learningField || ""
            });
        } catch {
            navigate("/login");
        }
    }, [navigate]);

    function handleChange(e) {
        const { name, value } = e.target;
        setProfile((prev) => ({
            ...prev,
            [name]: value
        }));
        if (savedMessage) setSavedMessage("");
    }

    function handleSave(e) {
        e.preventDefault();

        const trimmedName = profile.name.trim();
        if (!trimmedName) return;

        const existingUser = JSON.parse(localStorage.getItem("currentUser")) || {};
        const updatedUser = {
            ...existingUser,
            name: trimmedName,
            qualification: profile.qualification,
            learningField: profile.learningField
        };

        localStorage.setItem("currentUser", JSON.stringify(updatedUser));

        try {
            const rawStudents = localStorage.getItem("students");
            const students = rawStudents ? JSON.parse(rawStudents) : [];
            if (Array.isArray(students)) {
                const updatedStudents = students.map((student) =>
                    (student.email || "").trim().toLowerCase() ===
                    (updatedUser.email || "").trim().toLowerCase()
                        ? {
                              ...student,
                              name: updatedUser.name,
                              qualification: updatedUser.qualification,
                              learningField: updatedUser.learningField
                          }
                        : student
                );
                localStorage.setItem("students", JSON.stringify(updatedStudents));
            }
        } catch {
            // Ignore malformed storage data
        }

        setProfile((prev) => ({ ...prev, name: trimmedName }));
        setSavedMessage("Profile updated successfully!");
    }

    const rawName = profile.name || "Student";
    const formattedName = rawName.charAt(0).toUpperCase() + rawName.slice(1);

    return (
        <div className="profile-cement-page">
            <div className="container" style={{ maxWidth: "740px" }}>
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                    <h3 className="fw-bold text-dark mb-0">My Profile</h3>
                    <Link to="/dashboard" className="btn btn-dark btn-sm fw-semibold px-3 py-2">
                        ← Back to Dashboard
                    </Link>
                </div>

                <div className="profile-cement-card">
                    <div className="profile-top-strip d-flex align-items-center gap-3">
                        <div className="profile-badge-circle">
                            {formattedName.charAt(0)}
                        </div>
                        <div>
                            <div className="fw-bold fs-5">{formattedName}</div>
                            <div className="small text-light opacity-75">
                                {profile.qualification || "Qualification not set"} &bull;{" "}
                                {profile.learningField || "Learning field not set"}
                            </div>
                        </div>
                    </div>

                    {savedMessage && (
                        <div className="alert alert-success py-2" role="alert">
                            {savedMessage}
                        </div>
                    )}

                    <form onSubmit={handleSave}>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <label className="form-label">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    className="form-control"
                                    value={profile.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    className="form-control"
                                    value={profile.email}
                                    disabled
                                />
                            </div>

                            <div className="col-md-6">
                                <label className="form-label">Qualification</label>
                                <select
                                    name="qualification"
                                    className="form-select"
                                    value={profile.qualification}
                                    onChange={handleChange}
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

                            <div className="col-md-6">
                                <label className="form-label">Learning Field</label>
                                <select
                                    name="learningField"
                                    className="form-select"
                                    value={profile.learningField}
                                    onChange={handleChange}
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

                        <div className="d-flex justify-content-end gap-2 mt-4 pt-2 border-top">
                            <Link to="/dashboard" className="btn btn-outline-secondary px-3">
                                Cancel
                            </Link>
                            <button type="submit" className="btn btn-dark fw-semibold px-4">
                                Save Changes
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default MyProfile;