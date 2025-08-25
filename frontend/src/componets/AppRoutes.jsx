import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./LoginPage";
import RegisterPage from "./RegisterPage";
import Navbar from "./Navbar";
import Dashboard from "./Dashboard";
import AddHabitScreen from "./AddHabitScreen";
import ProgressReport from "./ProgressReport";
import Home from "./Home";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Auth Routes (without Navbar) */}
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* All routes with Navbar */}
        <Route element={<Navbar />}>
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/habit" element={<AddHabitScreen />} />
          <Route path="/progress" element={<ProgressReport />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
