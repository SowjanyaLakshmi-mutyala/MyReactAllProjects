import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function loadInitialEvents() {
    try {
        const raw = localStorage.getItem("careerEvents");
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function getStatusBadgeClass(status) {
    switch (status) {
        case "Selected / Earned":
        case "Completed":
            return "bg-success";
        case "Applied / In Progress":
            return "bg-primary";
        case "Planned":
        default:
            return "bg-warning text-dark";
    }
}

function getCategoryBadgeClass(category) {
    switch (category) {
        case "Hackathon":
            return "bg-info text-dark";
        case "Workshop":
            return "bg-secondary";
        case "Certification":
            return "bg-dark";
        case "Job / Internship":
        default:
            return "bg-primary-subtle text-primary border border-primary-subtle";
    }
}

function Events() {
    const navigate = useNavigate();

    const [events, setEvents] = useState(loadInitialEvents);
    const [title, setTitle] = useState("");
    const [organization, setOrganization] = useState("");
    const [category, setCategory] = useState("Job / Internship");
    const [status, setStatus] = useState("Applied / In Progress");
    const [eventDate, setEventDate] = useState("");
    const [notes, setNotes] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");

    useEffect(() => {
        const user = localStorage.getItem("currentUser");
        if (!user) {
            navigate("/login");
        }
    }, [navigate]);

    useEffect(() => {
        localStorage.setItem("careerEvents", JSON.stringify(events));
    }, [events]);

    function handleAddEvent(e) {
        e.preventDefault();
        if (!title.trim()) return;

        const isDoneStatus =
            status === "Completed" || status === "Selected / Earned";

        const newEvent = {
            id: Date.now(),
            title: title.trim(),
            organization: organization.trim() || "General",
            category,
            status,
            eventDate,
            notes: notes.trim(),
            completed: isDoneStatus
        };

        setEvents((prev) => [newEvent, ...prev]);
        setTitle("");
        setOrganization("");
        setCategory("Job / Internship");
        setStatus("Applied / In Progress");
        setEventDate("");
        setNotes("");
    }

    function handleStatusChange(id, nextStatus) {
        const isDoneStatus =
            nextStatus === "Completed" || nextStatus === "Selected / Earned";

        setEvents((prev) =>
            prev.map((item) =>
                item.id === id
                    ? { ...item, status: nextStatus, completed: isDoneStatus }
                    : item
            )
        );
    }

    function toggleEventCompleted(id) {
        setEvents((prev) =>
            prev.map((item) => {
                if (item.id !== id) return item;
                const nextCompleted = !item.completed;
                const nextStatus = nextCompleted
                    ? item.category === "Certification"
                        ? "Selected / Earned"
                        : "Completed"
                    : "Applied / In Progress";

                return { ...item, completed: nextCompleted, status: nextStatus };
            })
        );
    }

    function handleDeleteEvent(id) {
        setEvents((prev) => prev.filter((item) => item.id !== id));
    }

    const filteredEvents = events.filter((item) => {
        if (categoryFilter !== "All" && item.category !== categoryFilter) {
            return false;
        }
        if (statusFilter !== "All" && item.status !== statusFilter) {
            return false;
        }
        return true;
    });

    const activeCount = events.filter((item) => !item.completed).length;

    return (
        <div className="dashboard-bg py-4">
            <div className="container">
                {/* Page Header */}
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
                    <div>
                        <h2 className="fw-bold mb-1">Career &amp; Events</h2>
                        <p className="text-dark mb-0">
                            Track hackathons, workshops, certifications, and job/internship applications.
                        </p>
                    </div>
                    <Link to="/dashboard" className="btn btn-outline-dark fw-semibold"style={{ background: "black",color:"white" }}>
                        ← Back to Dashboard
                    </Link>
                </div>

                {/* Add Career / Event Entry Form */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                    <div className="card-body p-4">
                        <h5 className="fw-bold mb-3">Add Career Item or Event</h5>
                        <form onSubmit={handleAddEvent} className="row g-3 align-items-end">
                            <div className="col-md-4">
                                <label className="form-label">Role / Event / Certification</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g., Junior Frontend Developer / React Workshop"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="col-md-3">
                                <label className="form-label">Company / Organizer</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g., Tech Corp / Coding Club"
                                    value={organization}
                                    onChange={(e) => setOrganization(e.target.value)}
                                />
                            </div>

                            <div className="col-md-2">
                                <label className="form-label">Category</label>
                                <select
                                    className="form-select"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                >
                                    <option value="Job / Internship">Job / Internship</option>
                                    <option value="Hackathon">Hackathon</option>
                                    <option value="Workshop">Workshop</option>
                                    <option value="Certification">Certification</option>
                                </select>
                            </div>

                            <div className="col-md-3">
                                <label className="form-label">Status</label>
                                <select
                                    className="form-select"
                                    value={status}
                                    onChange={(e) => setStatus(e.target.value)}
                                >
                                    <option value="Planned">Planned</option>
                                    <option value="Applied / In Progress">Applied / In Progress</option>
                                    <option value="Completed">Completed</option>
                                    <option value="Selected / Earned">Selected / Earned</option>
                                </select>
                            </div>

                            <div className="col-md-3">
                                <label className="form-label">Date / Deadline</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={eventDate}
                                    onChange={(e) => setEventDate(e.target.value)}
                                />
                            </div>

                            <div className="col-md-5">
                                <label className="form-label">Notes / Link / Round Info (Optional)</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g., Technical round on Friday or credential ID"
                                    value={notes}
                                    onChange={(e) => setNotes(e.target.value)}
                                />
                            </div>

                            <div className="col-md-4 d-flex justify-content-end">
                                <button type="submit" className="btn btn-primary fw-semibold px-4">
                                    + Add Entry
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Career & Events List + Filters */}
                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body p-4">
                        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                            <div>
                                <h5 className="fw-bold mb-0">
                                    Tracked Items ({filteredEvents.length})
                                </h5>
                                <small className="text-secondary">
                                    {activeCount} active/upcoming &bull; {events.length} total saved
                                </small>
                            </div>

                            <div className="d-flex flex-wrap gap-2">
                                <div className="btn-group btn-group-sm flex-wrap" role="group">
                                    {[
                                        "All",
                                        "Job / Internship",
                                        "Hackathon",
                                        "Workshop",
                                        "Certification"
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

                                <select
                                    className="form-select form-select-sm"
                                    style={{ width: "auto" }}
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                >
                                    <option value="All">All Statuses</option>
                                    <option value="Planned">Planned</option>
                                    <option value="Applied / In Progress">Applied / In Progress</option>
                                    <option value="Completed">Completed</option>
                                    <option value="Selected / Earned">Selected / Earned</option>
                                </select>
                            </div>
                        </div>

                        {filteredEvents.length === 0 ? (
                            <p className="text-secondary mb-0">
                                No career items or events match this filter yet. Add an application, hackathon, workshop, or certification above.
                            </p>
                        ) : (
                            <div className="row g-3">
                                {filteredEvents.map((item) => (
                                    <div key={item.id} className="col-md-6">
                                        <div className="border rounded-4 p-3 h-100 bg-white d-flex flex-column justify-content-between">
                                            <div>
                                                <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                                                    <div className="d-flex align-items-center gap-2">
                                                        <input
                                                            type="checkbox"
                                                            className="form-check-input mt-0"
                                                            checked={item.completed}
                                                            onChange={() => toggleEventCompleted(item.id)}
                                                        />
                                                        <h6
                                                            className={`fw-bold mb-0 ${
                                                                item.completed
                                                                    ? "text-decoration-line-through text-muted"
                                                                    : ""
                                                            }`}
                                                        >
                                                            {item.title}
                                                        </h6>
                                                    </div>
                                                    <span className={`badge ${getStatusBadgeClass(item.status)}`}>
                                                        {item.status}
                                                    </span>
                                                </div>

                                                <div className="d-flex flex-wrap gap-2 mb-2">
                                                    <span className="badge bg-light text-dark border">
                                                        {item.organization}
                                                    </span>
                                                    <span className={`badge ${getCategoryBadgeClass(item.category)}`}>
                                                        {item.category}
                                                    </span>
                                                    {item.eventDate && (
                                                        <span className="badge bg-secondary-subtle text-dark border">
                                                            Date: {item.eventDate}
                                                        </span>
                                                    )}
                                                </div>

                                                {item.notes && (
                                                    <p className="text-secondary small mb-3">
                                                        {item.notes}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="d-flex justify-content-between align-items-center gap-2 pt-2 border-top">
                                                <select
                                                    className="form-select form-select-sm"
                                                    style={{ maxWidth: "200px" }}
                                                    value={item.status}
                                                    onChange={(e) =>
                                                        handleStatusChange(item.id, e.target.value)
                                                    }
                                                >
                                                    <option value="Planned">Planned</option>
                                                    <option value="Applied / In Progress">
                                                        Applied / In Progress
                                                    </option>
                                                    <option value="Completed">Completed</option>
                                                    <option value="Selected / Earned">
                                                        Selected / Earned
                                                    </option>
                                                </select>

                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() => handleDeleteEvent(item.id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Events;