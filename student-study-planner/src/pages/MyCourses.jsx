import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function loadInitialCourses() {
    try {
        const raw = localStorage.getItem("courses");
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function MyCourses() {
    const navigate = useNavigate();

    const [courses, setCourses] = useState(loadInitialCourses);
    const [title, setTitle] = useState("");
    const [instructor, setInstructor] = useState("");
    const [totalTopics, setTotalTopics] = useState(10);
    const [completedTopics, setCompletedTopics] = useState(0);
    const [filter, setFilter] = useState("All");

    useEffect(() => {
        const user = localStorage.getItem("currentUser");
        if (!user) {
            navigate("/login");
        }
    }, [navigate]);

    useEffect(() => {
        localStorage.setItem("courses", JSON.stringify(courses));
    }, [courses]);

    function handleAddCourse(e) {
        e.preventDefault();
        if (!title.trim()) return;

        const safeTotal = Math.max(1, Number(totalTopics) || 1);
        const safeCompleted = Math.min(
            safeTotal,
            Math.max(0, Number(completedTopics) || 0)
        );

        const newCourse = {
            id: Date.now(),
            title: title.trim(),
            instructor: instructor.trim() || "Self-Paced",
            totalTopics: safeTotal,
            completedTopics: safeCompleted
        };

        setCourses((prev) => [newCourse, ...prev]);
        setTitle("");
        setInstructor("");
        setTotalTopics(10);
        setCompletedTopics(0);
    }

    function updateTopicCount(id, delta) {
        setCourses((prev) =>
            prev.map((course) => {
                if (course.id !== id) return course;
                const nextCompleted = Math.min(
                    course.totalTopics,
                    Math.max(0, course.completedTopics + delta)
                );
                return { ...course, completedTopics: nextCompleted };
            })
        );
    }

    function handleDeleteCourse(id) {
        setCourses((prev) => prev.filter((course) => course.id !== id));
    }

    const filteredCourses = courses.filter((course) => {
        const isDone = course.completedTopics >= course.totalTopics;
        if (filter === "In Progress") return !isDone;
        if (filter === "Completed") return isDone;
        return true;
    });

    return (
    <div className="courses-bg py-4">
            <div className="container">
                {/* Page Header */}
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
                    <div>
                        <h2 className="fw-bold mb-1">My Courses</h2>
                        <p className="text-dark mb-0">
                            Track your subjects, syllabus topics, and completion progress. Syncs with your dashboard.
                        </p>
                    </div>
                    <Link to="/dashboard" className="btn btn-outline-dark fw-semibold "style={{ background: "black",color:"white" }}>
                        ← Back to Dashboard
                    </Link>
                </div>

                {/* Add Course Form */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                    <div className="card-body p-4">
                        <h5 className="fw-bold mb-3">Add New Course</h5>
                        <form onSubmit={handleAddCourse} className="row g-3 align-items-end">
                            <div className="col-md-4 " >
                                <label className="form-label">Course </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g., React JS & Routing"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="col-md-3">
                                <label className="form-label">Platform</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g., Full Stack Portal"
                                    value={instructor}
                                    onChange={(e) => setInstructor(e.target.value)}
                                />
                            </div>

                            <div className="col-md-2">
                                <label className="form-label">Total Topics</label>
                                <input
                                    type="number"
                                    min="1"
                                    className="form-control"
                                    value={totalTopics}
                                    onChange={(e) => setTotalTopics(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="col-md-3">
                                <label className="form-label">Completed Topics</label>
                                <input
                                    type="number"
                                    min="0"
                                    max={totalTopics || 1}
                                    className="form-control"
                                    value={completedTopics}
                                    onChange={(e) => setCompletedTopics(e.target.value)}
                                />
                            </div>

                            <div className="col-12 d-flex justify-content-end">
                                <button type="submit" className="btn btn-primary fw-semibold px-4">
                                    + Add Course
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Course List & Filter Tabs */}
                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body p-4">
                        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                            <h5 className="fw-bold mb-0">
                                Enrolled Courses ({filteredCourses.length})
                            </h5>

                            <div className="btn-group btn-group-sm" role="group">
                                {["All", "In Progress", "Completed"].map((tab) => (
                                    <button
                                        key={tab}
                                        type="button"
                                        className={`btn ${
                                            filter === tab ? "btn-primary" : "btn-outline-primary"
                                        }`}
                                        onClick={() => setFilter(tab)}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {filteredCourses.length === 0 ? (
                            <p className="text-secondary mb-0">
                                No courses in this view yet. Add a course above to start tracking your syllabus.
                            </p>
                        ) : (
                            <div className="row g-3">
                                {filteredCourses.map((course) => {
                                    const percent = Math.round(
                                        (course.completedTopics / course.totalTopics) * 100
                                    );
                                    const isCompleted = percent >= 100;

                                    return (
                                        <div key={course.id} className="col-md-6">
                                            <div className="border rounded-4 p-3 h-100 bg-white d-flex flex-column justify-content-between">
                                                <div>
                                                    <div className="d-flex justify-content-between align-items-start gap-2 mb-1">
                                                        <h6 className="fw-bold mb-0">{course.title}</h6>
                                                        <span
                                                            className={`badge ${
                                                                isCompleted
                                                                    ? "bg-success"
                                                                    : "bg-primary-subtle text-primary border border-primary-subtle"
                                                            }`}
                                                        >
                                                            {isCompleted ? "Completed" : `${percent}%`}
                                                        </span>
                                                    </div>
                                                    <p className="text-secondary small mb-3">
                                                        {course.instructor} &bull; {course.completedTopics} /{" "}
                                                        {course.totalTopics} topics completed
                                                    </p>
                                                </div>

                                                <div>
                                                    <div className="progress mb-3" style={{ height: "8px" }}>
                                                        <div
                                                            className={`progress-bar ${
                                                                isCompleted ? "bg-success" : "bg-primary"
                                                            }`}
                                                            role="progressbar"
                                                            style={{ width: `${percent}%` }}
                                                        />
                                                    </div>

                                                    <div className="d-flex justify-content-between align-items-center gap-2">
                                                        <div className="btn-group btn-group-sm">
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-secondary"
                                                                onClick={() => updateTopicCount(course.id, -1)}
                                                                disabled={course.completedTopics <= 0}
                                                            >
                                                                -1 Topic
                                                            </button>
                                                            <button
                                                                type="button"
                                                                className="btn btn-outline-primary"
                                                                onClick={() => updateTopicCount(course.id, 1)}
                                                                disabled={
                                                                    course.completedTopics >= course.totalTopics
                                                                }
                                                            >
                                                                +1 Topic
                                                            </button>
                                                        </div>

                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-outline-danger"
                                                            onClick={() => handleDeleteCourse(course.id)}
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MyCourses;