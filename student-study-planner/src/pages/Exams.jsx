import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function loadInitialExams() {
    try {
        const raw = localStorage.getItem("exams");
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

function getExamStatusBadge(examDate, completed) {
    if (completed) {
        return { label: "Completed", badgeClass: "bg-success" };
    }
    if (!examDate) {
        return { label: "Scheduled", badgeClass: "bg-primary" };
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const target = new Date(`${examDate}T00:00:00`);
    if (Number.isNaN(target.getTime())) {
        return { label: "Scheduled", badgeClass: "bg-primary" };
    }

    const diffDays = Math.round((target - today) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
        return { label: "Date Passed", badgeClass: "bg-secondary" };
    }
    if (diffDays === 0) {
        return { label: "Today", badgeClass: "bg-danger" };
    }
    if (diffDays <= 7) {
        return { label: `In ${diffDays}d`, badgeClass: "bg-warning text-dark" };
    }
    return { label: `In ${diffDays}d`, badgeClass: "bg-info text-dark" };
}

function Exams() {
    const navigate = useNavigate();

    const [exams, setExams] = useState(loadInitialExams);
    const [title, setTitle] = useState("");
    const [subject, setSubject] = useState("");
    const [entryType, setEntryType] = useState("Exam");
    const [examDate, setExamDate] = useState("");
    const [scoreNote, setScoreNote] = useState("");
    const [checklistDrafts, setChecklistDrafts] = useState({});
    const [typeFilter, setTypeFilter] = useState("All");

    useEffect(() => {
        const user = localStorage.getItem("currentUser");
        if (!user) {
            navigate("/login");
        }
    }, [navigate]);

    useEffect(() => {
        localStorage.setItem("exams", JSON.stringify(exams));
    }, [exams]);

    function handleAddExam(e) {
        e.preventDefault();
        if (!title.trim()) return;

        const newExam = {
            id: Date.now(),
            title: title.trim(),
            subject: subject.trim() || "General",
            entryType,
            examDate,
            scoreNote: scoreNote.trim(),
            completed: false,
            checklist: []
        };

        setExams((prev) => [newExam, ...prev]);
        setTitle("");
        setSubject("");
        setEntryType("Exam");
        setExamDate("");
        setScoreNote("");
    }

    function toggleExamCompleted(id) {
        setExams((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, completed: !item.completed } : item
            )
        );
    }

    function handleDeleteExam(id) {
        setExams((prev) => prev.filter((item) => item.id !== id));
    }

    function handleChecklistInput(examId, value) {
        setChecklistDrafts((prev) => ({ ...prev, [examId]: value }));
    }

    function handleAddChecklistItem(e, examId) {
        e.preventDefault();
        const text = (checklistDrafts[examId] || "").trim();
        if (!text) return;

        setExams((prev) =>
            prev.map((item) => {
                if (item.id !== examId) return item;
                const currentList = Array.isArray(item.checklist) ? item.checklist : [];
                return {
                    ...item,
                    checklist: [
                        ...currentList,
                        { id: `${Date.now()}-${Math.random()}`, text, done: false }
                    ]
                };
            })
        );

        setChecklistDrafts((prev) => ({ ...prev, [examId]: "" }));
    }

    function toggleChecklistItem(examId, checkId) {
        setExams((prev) =>
            prev.map((item) => {
                if (item.id !== examId) return item;
                const updatedList = (item.checklist || []).map((entry) =>
                    entry.id === checkId ? { ...entry, done: !entry.done } : entry
                );
                return { ...item, checklist: updatedList };
            })
        );
    }

    function deleteChecklistItem(examId, checkId) {
        setExams((prev) =>
            prev.map((item) => {
                if (item.id !== examId) return item;
                const updatedList = (item.checklist || []).filter(
                    (entry) => entry.id !== checkId
                );
                return { ...item, checklist: updatedList };
            })
        );
    }

    const filteredExams = exams.filter((item) => {
        if (typeFilter === "Exams") return item.entryType === "Exam";
        if (typeFilter === "Mock Tests") return item.entryType === "Mock Test";
        return true;
    });

    const upcomingCount = exams.filter((item) => !item.completed).length;

    return (
        <div className="dashboard-bg py-4">
            <div className="container">
                {/* Page Header */}
                <div className="d-flex flex-wrap justify-content-between align-items-center mb-4 gap-2">
                    <div>
                        <h2 className="fw-bold mb-1">Exams &amp; Revision</h2>
                        <p className="text-dark mb-0">
                            Keep track of upcoming exam dates, mock tests, and revision checklists.
                        </p>
                    </div>
                    <Link to="/dashboard" className="btn btn-outline-dark fw-semibold"style={{ background: "black",color:"white" }}>
                        ← Back to Dashboard
                    </Link>
                </div>

                {/* Add Exam or Mock Test Form */}
                <div className="card border-0 shadow-sm rounded-4 mb-4">
                    <div className="card-body p-4">
                        <h5 className="fw-bold mb-3">Add Exam or Mock Test</h5>
                        <form onSubmit={handleAddExam} className="row g-3 align-items-end">
                            <div className="col-md-4">
                                <label className="form-label">Exam / Mock Test Title</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g., Full Stack Mock Test #2"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="col-md-3">
                                <label className="form-label">Subject / Topic</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g., React & JavaScript"
                                    value={subject}
                                    onChange={(e) => setSubject(e.target.value)}
                                />
                            </div>

                            <div className="col-md-2">
                                <label className="form-label">Type</label>
                                <select
                                    className="form-select"
                                    value={entryType}
                                    onChange={(e) => setEntryType(e.target.value)}
                                >
                                    <option value="Exam">Exam</option>
                                    <option value="Mock Test">Mock Test</option>
                                </select>
                            </div>

                            <div className="col-md-3">
                                <label className="form-label">Exam / Test Date</label>
                                <input
                                    type="date"
                                    className="form-control"
                                    value={examDate}
                                    onChange={(e) => setExamDate(e.target.value)}
                                />
                            </div>

                            <div className="col-md-4">
                                <label className="form-label">Target or Score Note (Optional)</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="e.g., Target 85% or Scored 78/100"
                                    value={scoreNote}
                                    onChange={(e) => setScoreNote(e.target.value)}
                                />
                            </div>

                            <div className="col-md-8 d-flex justify-content-end">
                                <button type="submit" className="btn btn-primary fw-semibold px-4">
                                    + Add Entry
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Exams & Mock Tests List */}
                <div className="card border-0 shadow-sm rounded-4">
                    <div className="card-body p-4">
                        <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
                            <div>
                                <h5 className="fw-bold mb-0">
                                    Scheduled Exams &amp; Mock Tests ({filteredExams.length})
                                </h5>
                                <small className="text-secondary">
                                    {upcomingCount} active/upcoming
                                </small>
                            </div>

                            <div className="btn-group btn-group-sm" role="group">
                                {["All", "Exams", "Mock Tests"].map((tab) => (
                                    <button
                                        key={tab}
                                        type="button"
                                        className={`btn ${
                                            typeFilter === tab
                                                ? "btn-primary"
                                                : "btn-outline-primary"
                                        }`}
                                        onClick={() => setTypeFilter(tab)}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {filteredExams.length === 0 ? (
                            <p className="text-secondary mb-0">
                                No exams or mock tests in this view yet. Add one above to start your revision checklist.
                            </p>
                        ) : (
                            <div className="row g-3">
                                {filteredExams.map((item) => {
                                    const statusInfo = getExamStatusBadge(
                                        item.examDate,
                                        item.completed
                                    );
                                    const checklist = Array.isArray(item.checklist)
                                        ? item.checklist
                                        : [];
                                    const doneChecks = checklist.filter((c) => c.done).length;

                                    return (
                                        <div key={item.id} className="col-md-6">
                                            <div className="border rounded-4 p-3 h-100 bg-white d-flex flex-column justify-content-between">
                                                <div>
                                                    <div className="d-flex justify-content-between align-items-start gap-2 mb-2">
                                                        <div className="d-flex align-items-center gap-2">
                                                            <input
                                                                type="checkbox"
                                                                className="form-check-input mt-0"
                                                                checked={item.completed}
                                                                onChange={() => toggleExamCompleted(item.id)}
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
                                                        <span className={`badge ${statusInfo.badgeClass}`}>
                                                            {statusInfo.label}
                                                        </span>
                                                    </div>

                                                    <div className="d-flex flex-wrap gap-2 mb-3">
                                                        <span className="badge bg-light text-dark border">
                                                            {item.subject}
                                                        </span>
                                                        <span className="badge bg-primary-subtle text-primary border border-primary-subtle">
                                                            {item.entryType}
                                                        </span>
                                                        {item.examDate && (
                                                            <span className="badge bg-secondary-subtle text-dark border">
                                                                Date: {item.examDate}
                                                            </span>
                                                        )}
                                                        {item.scoreNote && (
                                                            <span className="badge bg-success-subtle text-success border border-success-subtle">
                                                                {item.scoreNote}
                                                            </span>
                                                        )}
                                                    </div>

                                                    {/* Revision Checklist */}
                                                    <div className="bg-light rounded-3 p-3 mb-3">
                                                        <div className="d-flex justify-content-between align-items-center mb-2">
                                                            <span className="small fw-semibold">
                                                                Revision Checklist
                                                            </span>
                                                            <small className="text-secondary">
                                                                {doneChecks}/{checklist.length} done
                                                            </small>
                                                        </div>

                                                        {checklist.length > 0 && (
                                                            <ul className="list-unstyled mb-2">
                                                                {checklist.map((entry) => (
                                                                    <li
                                                                        key={entry.id}
                                                                        className="d-flex justify-content-between align-items-center py-1 small"
                                                                    >
                                                                        <label className="d-flex align-items-center gap-2 mb-0">
                                                                            <input
                                                                                type="checkbox"
                                                                                className="form-check-input mt-0"
                                                                                checked={entry.done}
                                                                                onChange={() =>
                                                                                    toggleChecklistItem(
                                                                                        item.id,
                                                                                        entry.id
                                                                                    )
                                                                                }
                                                                            />
                                                                            <span
                                                                                className={
                                                                                    entry.done
                                                                                        ? "text-decoration-line-through text-muted"
                                                                                        : ""
                                                                                }
                                                                            >
                                                                                {entry.text}
                                                                            </span>
                                                                        </label>
                                                                        <button
                                                                            type="button"
                                                                            className="btn btn-link btn-sm text-danger p-0 text-decoration-none"
                                                                            onClick={() =>
                                                                                deleteChecklistItem(
                                                                                    item.id,
                                                                                    entry.id
                                                                                )
                                                                            }
                                                                        >
                                                                            ×
                                                                        </button>
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        )}

                                                        <form
                                                            onSubmit={(e) =>
                                                                handleAddChecklistItem(e, item.id)
                                                            }
                                                            className="d-flex gap-2"
                                                        >
                                                            <input
                                                                type="text"
                                                                className="form-control form-control-sm"
                                                                placeholder="Add revision topic..."
                                                                value={checklistDrafts[item.id] || ""}
                                                                onChange={(e) =>
                                                                    handleChecklistInput(
                                                                        item.id,
                                                                        e.target.value
                                                                    )
                                                                }
                                                            />
                                                            <button
                                                                type="submit"
                                                                className="btn btn-sm btn-outline-primary"
                                                            >
                                                                Add
                                                            </button>
                                                        </form>
                                                    </div>
                                                </div>

                                                <div className="d-flex justify-content-end">
                                                    <button
                                                        type="button"
                                                        className="btn btn-sm btn-outline-danger"
                                                        onClick={() => handleDeleteExam(item.id)}
                                                    >
                                                        Delete
                                                    </button>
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

export default Exams;