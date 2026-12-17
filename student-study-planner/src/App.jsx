
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import MyProfile from "./pages/MyProfile";
import MyCourses from "./pages/MyCourses";
import StudyPlanner from "./pages/StudyPlanner";
import TaskManager from "./pages/TaskManager";
import Exams from "./pages/Exams";
import Events from "./pages/Events";
import "./App.css";


function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login"element={<Login/>}/>
                <Route path="/dashboard" element={<Dashboard/>} />
                <Route path="/profile" element={<MyProfile />} />
                <Route path="/courses" element={<MyCourses/>} />
                <Route path="/study-planner" element={<StudyPlanner />} />
                <Route path="/tasks" element={<TaskManager/>} />
                <Route path="/exams" element={<Exams/>} />
                <Route path="/events" element={<Events/>} />
            </Routes>

        </BrowserRouter>
    );
}

export default App;
