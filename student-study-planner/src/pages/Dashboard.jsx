import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Dashboard() {
    const navigate = useNavigate();
    const [currentUser, setCurrentUser] = useState(null);

    // Load counts from localStorage (defaults to 0 until you add items)
    const courses = JSON.parse(localStorage.getItem("courses")) || [];
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const pendingTasks = tasks.filter(
        (t) => t.status !== "Completed" && t.completed !== true
    );
    const completedTasks = tasks.filter(
        (t) => t.status === "Completed" || t.completed === true
    );

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("currentUser"));
        if (!user) {
            navigate("/login");
        } else {
            setCurrentUser(user);
        }
    }, [navigate]);

  

    if (!currentUser) {
        return null;
    }

    return (
        <div className="dashboard-bg py-4">
            <div className="container">

                {/* Welcome Banner & Student Profile Summary */}
                <div className="card border-0 shadow-sm rounded-4 mb-4 bg-primary text-white">
                    <div className="card-body p-4 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                        <div>
                            <span className="badge bg-light text-primary fw-semibold mb-2">
                                Student Dashboard
                            </span>
                            <h2 className="fw-bold mb-1">
                                Welcome back, {currentUser.name}!
                            </h2>
                            <p className="mb-0 opacity-75">
                                {currentUser.qualification || "Student"} &bull;{" "}
                                {currentUser.learningField || "General Studies"} &bull;{" "}
                                {currentUser.email}
                            </p>
                        </div>

                        <div className="d-flex gap-2">
                            <Link to="/profile" className="btn btn-light text-primary fw-semibold">
                                My Profile
                            </Link>
                          
                        </div>
                    </div>
                </div>

                {/* Quick Stats Row */}
                <div className="row g-3 mb-4">
                    <div className="col-md-3 col-6">
                        <div className="card module-glass-card border-0 shadow-sm rounded-4 text-center p-3 h-100">
                            <h3 className="fw-bold text-primary mb-1">{courses.length}</h3>
                            <p className="text-dark small mb-0">Enrolled Courses</p>
                        </div>
                    </div>

                    <div className="col-md-3 col-6">
                        <div className="card module-glass-card border-0 shadow-sm rounded-4 text-center p-3 h-100">
                            <h3 className="fw-bold text-warning mb-1">{pendingTasks.length}</h3>
                            <p className="text-dark small mb-0">Pending Tasks</p>
                        </div>
                    </div>

                    <div className="col-md-3 col-6">
                        <div className="card module-glass-card border-0 shadow-sm rounded-4 text-center p-3 h-100">
                            <h3 className="fw-bold text-success mb-1">{completedTasks.length}</h3>
                            <p className="text-dark small mb-0">Completed Tasks</p>
                        </div>
                    </div>

                    <div className="col-md-3 col-6">
                        <div className="card module-glass-card border-0 shadow-sm rounded-4 text-center p-3 h-100">
                            <h3 className="fw-bold text-info mb-1">
                                {tasks.length > 0
                                    ? Math.round((completedTasks.length / tasks.length) * 100)
                                    : 0}%
                            </h3>
                            <p className="text-dark small mb-0">Overall Progress</p>
                        </div>
                    </div>
                </div>

                {/* Module Navigation Cards */}
                <h4 className="fw-bold mb-3">Your Workspace Modules</h4>
                <div className="row g-4">

                    {/* My Courses */}
                    <div className="col-md-4">
                        <div className="card module-glass-card border-0 shadow-sm rounded-4 h-100 p-3">
                            <div className="card-body d-flex flex-column">
                                <h5 className="fw-bold text-primary">My Courses</h5>
                                <p className="text-dark small flex-grow-1">
                                    Manage your subjects, track syllabus topics, and monitor course completion.
                                </p>
                                <Link to="/courses" className="btn btn-outline-primary fw-semibold mt-2">
                                    Open Courses
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Study Planner */}
                    <div className="col-md-4">
                        <div className="card module-glass-card border-0 shadow-sm rounded-4 h-100 p-3">
                            <div className="card-body d-flex flex-column">
                                <h5 className="fw-bold text-primary">Study Planner</h5>
                                <p className="text-dark small flex-grow-1">
                                    Organize your daily study timetable, revision slots, and learning goals.
                                </p>
                                <Link to="/study-planner" className="btn btn-outline-primary fw-semibold mt-2">
                                    Open Planner
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Task Manager */}
                    <div className="col-md-4">
                        <div className="card module-glass-card border-0 shadow-sm rounded-4 h-100 p-3">
                            <div className="card-body d-flex flex-column">
                                <h5 className="fw-bold text-primary">Task Manager</h5>
                                <p className="text-dark small flex-grow-1">
                                    Add assignments, set task priorities, and track upcoming project deadlines.
                                </p>
                                <Link to="/tasks" className="btn btn-outline-primary fw-semibold mt-2">
                                    Manage Tasks
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Exams */}
                    <div className="col-md-4">
                        <div className="card module-glass-card border-0 shadow-sm rounded-4 h-100 p-3">
                            <div className="card-body d-flex flex-column">
                                <h5 className="fw-bold text-primary">Exams &amp; Revision</h5>
                                <p className="text-dark small flex-grow-1">
                                    Keep track of upcoming exam dates, mock tests, and revision checklists.
                                </p>
                                <Link to="/exams" className="btn btn-outline-primary fw-semibold mt-2">
                                    View Exams
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Events & Hackathons */}
                    <div className="col-md-4">
                        <div className="card module-glass-card border-0 shadow-sm rounded-4 h-100 p-3">
                            <div className="card-body d-flex flex-column">
                                <h5 className="fw-bold text-primary">Career &amp; Events</h5>
                                <p className="text-dark small flex-grow-1">
                                    Track hackathons, workshops, certifications, and job/internship applications.
                                </p>
                                <Link to="/events" className="btn btn-outline-primary fw-semibold mt-2">
                                    Explore Events
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* My Profile */}
                    <div className="col-md-4">
                        <div className="card module-glass-card border-0 shadow-sm rounded-4 h-100 p-3">
                            <div className="card-body d-flex flex-column">
                                <h5 className="fw-bold text-primary">My Profile</h5>
                                <p className="text-dark small flex-grow-1">
                                    View or update your student profile details, qualification, and learning track.
                                </p>
                                <Link to="/profile" className="btn btn-outline-primary fw-semibold mt-2">
                                    View Profile
                                </Link>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Dashboard;