import { Link, useNavigate } from "react-router-dom";
import "../App.css";

function Home() {
    const navigate = useNavigate();
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    function handleLogout() {
        localStorage.removeItem("currentUser");
        navigate("/login");
    }

    return (
        <div className="home-bg d-flex flex-column">
            {/* Hero Section */}
            <header className="home-hero py-5">
                <div className="container text-center py-3">
                    <span className="badge bg-primary-subtle text-primary px-3 py-2 rounded-pill mb-3 fw-semibold">
                        Student Study Planner &amp; Task Management System
                    </span>

                    {currentUser ? (
                        <>
                            <h1 className="display-5 fw-bold text-dark mb-3">
                                Welcome {currentUser.name} 🎓
                            </h1>
                           <p className="lead text-dark mx-auto mb-4" style={{ maxWidth: "650px" }}>
                       <b> Ready to continue your <strong>{currentUser.learningField || "learning"}</strong> journey?
             Open your dashboard to manage courses, study schedules, and tasks.</b>
                    </p>
                            <div className="d-flex justify-content-center gap-3">
                                <Link to="/dashboard" className="btn btn-primary btn-lg px-4 fw-semibold">
                                    Go to Dashboard
                                </Link>
                            </div>
                        </>
                    ) : (
                        <>
                            <h1 className="display-5 fw-bold text-dark mb-3">
                                Organize Your Studies. Master Every Deadline.
                            </h1>
                            <p className="lead text-dark mx-auto mb-4" style={{ maxWidth: "650px" }}>
                               <b> StudyMate helps students plan daily study timetables, track coursework,
                                manage assignments, and stay prepared for exams and career milestones.</b>
                            </p>
                            <div className="d-flex justify-content-center gap-3">
                                <Link to="/register" className="btn btn-primary btn-lg px-4 fw-semibold">
                                    Get Started
                                </Link>
                                <Link to="/login" className="btn btn-outline-primary btn-lg px-4 fw-semibold">
                                    Login
                                </Link>
                            </div>
                        </>
                    )}
                </div>
            </header>

            {/* Feature Modules */}
            <main className="container my-5 flex-grow-1">
                <div className="text-center mb-4">
                    <h2 className="fw-bold">Core Modules</h2>
                    <p className="text-dark">
                        Everything you need to stay organized throughout your semester
                    </p>
                </div>

                <div className="row g-4">
                    {/* Student Study Planner */}
                    <div className="col-md-4">
                        <div className="card module-card-planner h-100 border-0 shadow-sm rounded-4 p-3">
                            <div className="card-body">
                                <h5 className="card-title fw-bold text-primary mb-3">
                                    Student Study Planner
                                </h5>
                                <p className="card-text text-dark">
                                    Plan your daily routine and keep track of every subject.
                                </p>
                                <ul className="list-unstyled text-dark small mb-0">
                                    <li className="mb-1">• My Courses &amp; Subject Tracker</li>
                                    <li className="mb-1">• Daily Study Timetable</li>
                                    <li className="mb-1">• Revision Planner &amp; Exam Schedule</li>
                                    <li>• Learning Progress Overview</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Task Management System */}
                    <div className="col-md-4">
                        <div className="card module-card-tasks h-100 border-0 shadow-sm rounded-4 p-3">
                            <div className="card-body">
                                <h5 className="card-title fw-bold text-success mb-3">
                                    Task Management System
                                </h5>
                                <p className="card-text text-dark">
                                    Stay on top of assignments, projects, and submission deadlines.
                                </p>
                                <ul className="list-unstyled text-dark small mb-0">
                                    <li className="mb-1">• Add, Pending &amp; Completed Tasks</li>
                                    <li className="mb-1">• Assignments &amp; Projects</li>
                                    <li className="mb-1">• Task Deadlines</li>
                                    <li>• Priority Management</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Career & Events */}
                    <div className="col-md-4">
                        <div className="card module-card-career h-100 border-0 shadow-sm rounded-4 p-3">
                            <div className="card-body">
                                <h5 className="card-title fw-bold text-info-emphasis mb-3">
                                    Career &amp; Growth
                                </h5>
                                <p className="card-text text-dark">
                                    Prepare for placements, hackathons, and technical milestones.
                                </p>
                                <ul className="list-unstyled text-dark small mb-0">
                                    <li className="mb-1">• Jobs &amp; Applications</li>
                                    <li className="mb-1">• Interview Preparation</li>
                                    <li className="mb-1">• Hackathons &amp; Workshops</li>
                                    <li>• Certifications &amp; Achievements</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="border-top py-3 text-center text-dark small">
                <div className="container">
                 <b> ©  </b> {new Date().getFullYear()} StudyMate — Student Study Planner &amp;Task Management System
                </div>
            </footer>
        </div>
    );
}

export default Home;