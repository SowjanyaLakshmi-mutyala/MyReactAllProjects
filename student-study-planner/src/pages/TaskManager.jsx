import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function loadInitialTasks() {
    try {
        const raw = localStorage.getItem("tasks");
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function getDeadlineStatus(dueDate, completed) {
    if (completed || !dueDate) return null;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const target = new Date(`${dueDate}T00:00:00`);
    if (Number.isNaN(target.getTime())) return null;

    const diffDays = Math.round((target - today) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
        return { label: `Overdue (${Math.abs(diffDays)}d ago)`, badgeClass: "bg-danger" };
    }
    if (diffDays === 0) {
        return { label: "Due Today", badgeClass: "bg-warning text-dark" };
    }
    if (diffDays <= 3) {
        return { label: `Due in ${diffDays}d`, badgeClass: "bg-info text-dark" };
    }
    return { label: `Due ${dueDate}`, badgeClass: "bg-light text-dark border" };
}

function TaskManager() {
    const navigate = useNavigate();

    const [tasks, setTasks] = useState(loadInitialTasks);
    const [title, setTitle] = useState("");
    const [subject, setSubject] = useState("");
    const [itemType, setItemType] = useState("Assignment");
    const [priority, setPriority] = useState("Medium");
    const [dueDate, setDueDate] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [priorityFilter, setPriorityFilter] = useState("All");

    useEffect(() => {
        const user = localStorage.getItem("currentUser");
        if (!user) {
            navigate("/login");
        }
    }, [navigate]);

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    function handleAddTask(e) {
        e.preventDefault();
        if (!title.trim()) return;

        const newTask = {
            id: Date.now(),
            title: title.trim(),
            subject: subject.trim() || "General",
            itemType,
            priority,
            dueDate,
            completed: false
        };

        setTasks((prev) => [newTask, ...prev]);
        setTitle("");
        setSubject("");
        setItemType("Assignment");
        setPriority("Medium");
        setDueDate("");
    }

    function toggleTaskCompleted(id) {
        setTasks((prev) =>
            prev.map((task) =>
                task.id === id ? { ...task, completed: !task.completed } : task
            )
        );
    }

    function handleDeleteTask(id) {
        setTasks((prev) => prev.filter((task) => task.id !== id));
    }

    const filteredTasks = tasks.filter((task) => {
        if (statusFilter === "Pending" && task.completed) return false;
        if (statusFilter === "Completed" && !task.completed) return false;
        if (priorityFilter !== "All" && task.priority !== priorityFilter) return false;
        return true;
    });

    const pendingCount = tasks.filter((task) => !task.completed).length;
    const highPriorityCount = tasks.filter(
        (task) => !task.completed && task.priority === "High"
    ).length;

    return (
        <div className="dashboard-bg py-4">
            <div className="container">
                {/* Page Header */}
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
                    <div>
                        <h2 className="fw-bold mb-1">Task Manager</h2>
                        <p className="text-dark mb-0">
                            Add assignments, set task priorities, and track upcoming project deadlines.
                        </p>
                    </div>
                    <Link to="/dashboard" className="btn btn-outline-primary fw-semibold"style={{ background: "black",color:"white" }}>
                        ← Back to Dashboard
                    </Link>
                </div>

                {/* Add Assignment / Project Task Form */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                    <div className="card-body p-4">
                        <h5 className="fw-bold mb-3">Add Assignment or Project Task</h5>
                        <form onSubmit={handleAddTask} className="row g-3 align-items-end">
                            <div className="col-md-4">
                                <label className="form-label">Task Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g., Submit React Router mini-project"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="col-md-3">
                                <label className="form-label">Subject / Project</label>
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
                                    value={itemType}
                                    onChange={(e) => setItemType(e.target.value)}
                                >
                                    <option value="Assignment">Assignment</option>
                                    <option value="Project">Project</option>
                                    <option value="Task">Task</option>
                                </select>
                            </div>

                            <div className="col-md-3">
                                <label className="form-label">Priority</label>
                                <select
                                    className="form-select"
                                    value={priority}
                                    onChange={(e) => setPriority(e.target.value)}
                                >
                                    <option value="High">High</option>
                                    <option value="Medium">Medium</option>
                                    <option value="Low">Low</option>
                                </select>
                            </div>

                            <div className="col-md-3">
                                <label className="form-label">Deadline Date</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={dueDate}
                                    onChange={(e) => setDueDate(e.target.value)}
                                />
                            </div>

                            <div className="col-md-9 d-flex justify-content-end">
                                <button type="submit" className="btn btn-primary fw-semibold px-4">
                                    + Add Task
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Task List & Filters */}
                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body p-4">
                        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                            <div>
                                <h5 className="fw-bold mb-0">
                                    Tasks & Deadlines ({filteredTasks.length})
                                </h5>
                                <small className="text-secondary">
                                    {pendingCount} pending &bull; {highPriorityCount} high-priority open
                                </small>
                            </div>

                            <div className="d-flex flex-wrap gap-2">
                                <div className="btn-group btn-group-sm" role="group">
                                    {["All", "Pending", "Completed"].map((tab) => (
                                        <button
                                            key={tab}
                                            type="button"
                                            className={`btn ${
                                                statusFilter === tab
                                                    ? "btn-primary"
                                                    : "btn-outline-primary"
                                            }`}
                                            onClick={() => setStatusFilter(tab)}
                                        >
                                            {tab}
                                        </button>
                                    ))}
                                </div>

                                <select
                                    className="form-select form-select-sm"
                                    style={{ width: "auto" }}
                                    value={priorityFilter}
                                    onChange={(e) => setPriorityFilter(e.target.value)}
                                >
                                    <option value="All">All Priorities</option>
                                    <option value="High">High Priority</option>
                                    <option value="Medium">Medium Priority</option>
                                    <option value="Low">Low Priority</option>
                                </select>
                            </div>
                        </div>

                        {filteredTasks.length === 0 ? (
                            <p className="text-secondary mb-0">
                                No tasks match the selected filters. Add an assignment or project deadline above.
                            </p>
                        ) : (
                            <ul className="list-group list-group-flush">
                                {filteredTasks.map((task) => {
                                    const priorityBadge =
                                        task.priority === "High"
                                            ? "bg-danger"
                                            : task.priority === "Medium"
                                            ? "bg-warning text-dark"
                                            : "bg-secondary";

                                    const deadlineInfo = getDeadlineStatus(
                                        task.dueDate,
                                        task.completed
                                    );

                                    return (
                                        <li
                                            key={task.id}
                                            className="list-group-item py-3 d-flex justify-content-between align-items-center flex-wrap gap-2"
                                        >
                                            <div className="d-flex align-items-center gap-2 flex-wrap">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input mt-0"
                                                    checked={task.completed}
                                                    onChange={() => toggleTaskCompleted(task.id)}
                                                />
                                                <span
                                                    className={
                                                        task.completed
                                                            ? "text-decoration-line-through text-muted"
                                                            : "fw-semibold"
                                                    }
                                                >
                                                    {task.title}
                                                </span>
                                                <span className="badge bg-light text-dark border">
                                                    {task.subject}
                                                </span>
                                                <span className="badge bg-primary-subtle text-primary border border-primary-subtle">
                                                    {task.itemType}
                                                </span>
                                                <span className={`badge ${priorityBadge}`}>
                                                    {task.priority}
                                                </span>
                                                {task.completed && task.dueDate && (
                                                    <small className="text-muted">
                                                        Deadline: {task.dueDate}
                                                    </small>
                                                )}
                                                {deadlineInfo && (
                                                    <span className={`badge ${deadlineInfo.badgeClass}`}>
                                                        {deadlineInfo.label}
                                                    </span>
                                                )}
                                            </div>

                                            <button
                                                type="button"
                                                className="btn btn-sm btn-outline-danger"
                                                onClick={() => handleDeleteTask(task.id)}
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

export default TaskManager;