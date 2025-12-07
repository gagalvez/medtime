import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Header from "./components/Header";
import HomePage from "./pages/home/HomePage";
import AppointmentPage from "./pages/appointment/AppointmentPage";
import LoginPage from "./pages/login/LoginPage";
import SignupPage from "./pages/signup/SignupPage";
import ProfilePage from "./pages/profile/ProfilePage";
import AppointmentsListPage from "./pages/appointments-list/AppointmentsListPage";

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-gray-50">
          <Header />
          <main className="pt-16">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              
              {/* Rutas protegidas */}
              <Route 
                path="/agendar_cita" 
                element={
                  <ProtectedRoute>
                    <AppointmentPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/mis-citas" 
                element={
                  <ProtectedRoute>
                    <AppointmentsListPage />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/perfil" 
                element={
                  <ProtectedRoute>
                    <ProfilePage />
                  </ProtectedRoute>
                } 
              />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
