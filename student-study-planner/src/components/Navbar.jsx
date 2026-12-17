import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const nav = useNavigate();

    // Check currentUser first, falling back to user for compatibility
    const user =
        localStorage.getItem("currentUser") || localStorage.getItem("user");

    function handleLogout() {
        localStorage.removeItem("currentUser");
        localStorage.removeItem("user");
        setMenuOpen(false);
        nav("/login");
    }

    function closeMenu() {
        setMenuOpen(false);
    }

    return (
        <nav className="navbar navbar-expand-lg "style={{backgroundColor:"#bacfea",borderBottom: "2px solid #5c7699",}}>
            <div className="container">
                <Link className="navbar-brand " to="/" onClick={closeMenu}>
                    🎓 StudyMate
                </Link>

                <button
                    className="navbar-toggler bg-white"
                    type="button"
                    aria-expanded={menuOpen}
                    aria-label="Toggle navigation"
                    onClick={() => setMenuOpen((prev) => !prev)}
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className={`collapse navbar-collapse justify-content-end ${
                        menuOpen ? "show" : ""
                    }`}
                    id="navbarContent"
                >
                    <ul className="navbar-nav">
                        <li className="nav-item">
                            <Link className="nav-link " to="/" onClick={closeMenu}>
                            <b>   Home</b>
                            </Link>
                        </li>

                        {user ? (
                            <li className="nav-item">
                                <button
                                    type="button"
                                    className="nav-link btn btn-link text-decoration-none"
                                    onClick={handleLogout}
                                >
                                    <b>Logout</b>
                                </button>
                            </li>
                        ) : (
                            <>
                                <li className="nav-item">
                                    <Link
                                        className="nav-link"
                                        to="/login"
                                        onClick={closeMenu}
                                    >
                                        <b>Login</b>
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link
                                        className="nav-link"
                                        to="/register"
                                        onClick={closeMenu}
                                    >
                                       <b> Register</b>
                                    </Link>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;