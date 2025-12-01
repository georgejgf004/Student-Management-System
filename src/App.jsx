import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/*"
          element={
            <Sidebar>
              <Routes>
                <Route path="dashboard" element={<Dashboard />} />
              </Routes>
            </Sidebar>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
