import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function loadInitialPlans() {
    try {
        const raw = localStorage.getItem("studyPlans");
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function StudyPlanner() {
    const navigate = useNavigate();

    const [plans, setPlans] = useState(loadInitialPlans);
    const [topic, setTopic] = useState("");
    const [subject, setSubject] = useState("");
    const [slotType, setSlotType] = useState("Daily Timetable");
    const [dayOrDate, setDayOrDate] = useState("");
    const [timeSlot, setTimeSlot] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");

    useEffect(() => {
        const user = localStorage.getItem("currentUser");
        if (!user) {
            navigate("/login");
        }
    }, [navigate]);

    useEffect(() => {
        localStorage.setItem("studyPlans", JSON.stringify(plans));
    }, [plans]);

    function handleAddPlan(e) {
        e.preventDefault();
        if (!topic.trim()) return;

        const newPlan = {
            id: Date.now(),
            topic: topic.trim(),
            subject: subject.trim() || "General",
            slotType,
            dayOrDate,
            timeSlot: timeSlot.trim() || "Flexible",
            completed: false
        };

        setPlans((prev) => [newPlan, ...prev]);
        setTopic("");
        setSubject("");
        setSlotType("Daily Timetable");
        setDayOrDate("");
        setTimeSlot("");
    }

    function togglePlanCompleted(id) {
        setPlans((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, completed: !item.completed } : item
            )
        );
    }

    function handleDeletePlan(id) {
        setPlans((prev) => prev.filter((item) => item.id !== id));
    }

    const filteredPlans = plans.filter((item) => {
        if (categoryFilter === "All") return true;
        return item.slotType === categoryFilter;
    });

    const completedCount = plans.filter((item) => item.completed).length;

    return (
        <div className="dashboard-bg py-4">
            <div className="container">
                {/* Page Header */}
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
                    <div>
                        <h2 className="fw-bold mb-1">Study Planner</h2>
                        <p className="text-dark mb-0">
                            Organize your daily study timetable, revision slots, and learning goals.
                        </p>
                    </div>
                    <Link to="/dashboard" className="btn btn-outline-primary fw-semibold"style={{ background: "black",color:"white" }}>
                        ← Back to Dashboard
                    </Link>
                </div>

                {/* Add Study Slot / Goal Form */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                    <div className="card-body p-4">
                        <h5 className="fw-bold mb-3">Add Study Slot or Learning Goal</h5>
                        <form onSubmit={handleAddPlan} className="row g-3 align-items-end">
                            <div className="col-md-4">
                                <label className="form-label">Topic / Learning Goal</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g., Revise React Hooks & Router"
                                    value={topic}
                                    onChange={(e) => setTopic(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="col-md-3">
                                <label className="form-label">Subject / Module</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g., React JS"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                />
                            </div>

                            <div className="col-md-2">
                                <label className="form-label">Type</label>
                                <select
                                    className="form-select"
                                    value={slotType}
                                    onChange={(e) => setSlotType(e.target.value)}
                                >
                                    <option value="Daily Timetable">Daily Timetable</option>
                                    <option value="Revision Slot">Revision Slot</option>
                                    <option value="Learning Goal">Learning Goal</option>
                                </select>
                            </div>

                            <div className="col-md-3">
                                <label className="form-label">Target Date</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={dayOrDate}
                                    onChange={(e) => setDayOrDate(e.target.value)}
                                />
                            </div>

                            <div className="col-md-4">
                                <label className="form-label">Time Slot / Duration</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g., 6:00 PM – 7:30 PM or 90 mins"
                                    value={timeSlot}
                                    onChange={(e) => setTimeSlot(e.target.value)}
                                />
                            </div>

                            <div className="col-md-8 d-flex justify-content-end">
                                <button type="submit" className="btn btn-primary fw-semibold px-4">
                                    + Add to Planner
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Planned Slots & Filter Tabs */}
                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body p-4">
                        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                            <div>
                                <h5 className="fw-bold mb-0">
                                    Study Schedule ({filteredPlans.length})
                                </h5>
                                <small className="text-secondary">
                                    {completedCount} of {plans.length} sessions/goals completed
                                </small>
                            </div>

                            <div className="btn-group btn-group-sm flex-wrap" role="group">
                                {[
                                    "All",
                                    "Daily Timetable",
                                    "Revision Slot",
                                    "Learning Goal"
                                ].map((tab) => (
                                    <button
                                        key={tab}
                                        type="button"
                                        className={`btn ${
                                            categoryFilter === tab
                                                ? "btn-primary"
                                                : "btn-outline-primary"
                                        }`}
                                        onClick={() => setCategoryFilter(tab)}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {filteredPlans.length === 0 ? (
                            <p className="text-secondary mb-0">
                                No study items in this category yet. Add a daily timetable slot, revision block, or learning goal above.
                            </p>
                        ) : (
                            <ul className="list-group list-group-flush">
                                {filteredPlans.map((item) => {
                                    const badgeClass =
                                        item.slotType === "Revision Slot"
                                            ? "bg-warning text-dark"
                                            : item.slotType === "Learning Goal"
                                            ? "bg-info text-dark"
                                            : "bg-primary";

                                    return (
                                        <li
                                            key={item.id}
                                            className="list-group-item py-3 d-flex justify-content-between align-items-center flex-wrap gap-2"
                                        >
                                            <div className="d-flex align-items-center gap-2 flex-wrap">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input mt-0"
                                                    checked={item.completed}
                                                    onChange={() => togglePlanCompleted(item.id)}
                                                />
                                                <span
                                                    className={
                                                        item.completed
                                                            ? "text-decoration-line-through text-muted"
                                                            : "fw-semibold"
                                                    }
                                                >
                                                    {item.topic}
                                                </span>
                                                <span className="badge bg-light text-dark border">
                                                    {item.subject}
                                                </span>
                                                <span className={`badge ${badgeClass}`}>
                                                    {item.slotType}
                                                </span>
                                                <span className="badge bg-secondary-subtle text-dark border">
                                                    {item.timeSlot}
                                                </span>
                                                {item.dayOrDate && (
                                                    <small className="text-muted">
                                                        Date: {item.dayOrDate}
                                                    </small>
                                                )}
                                            </div>

                                            <button
                                                type="button"
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => handleDeletePlan(item.id)}
                                            >
                                                Delete
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default StudyPlanner;