import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Reports from "./pages/Reports";
import Attendance from "./pages/Attendance";
import Marks from "./pages/Marks";
import TaskForm from "./components/TaskForm";
import Tasks from "./pages/Tasks";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/students" element={<Students />} />

        <Route path="/marks" element={<Marks />} />

        <Route path="/attendance" element={<Attendance />} />

        <Route path="/reports" element={<Reports />} />

        {/* Task Form Route */}
        <Route path="/tasks" element={<TaskForm />} />

        <Route path="/tasks" element={<Tasks />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;