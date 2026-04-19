import './App.css';
import AuthFile from './AuthFile'; // Assuming you've renamed AUTHFILE.JS to AuthFile.js
import Dashboard from './Dashboard'; // Import the new Dashboard component
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import ForgotPassword from './ForgotPassword'; // Import the new ForgotPassword component

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Route for the login/signup form */}
        <Route path="/login" element={<AuthFile />} />
        <Route path="/forgotpassword" element={<ForgotPassword />} />
        {/* Route for the dashboard after successful login */}
        <Route path="/dashboard" element={<Dashboard />} />
        {/* Redirect any unmatched paths to the login page */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}
