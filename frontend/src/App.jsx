import { BrowserRouter, Routes, Route } from "react-router-dom";

import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import ReportDetails from "./pages/ReportDetails";

function App() {
    return (
        <BrowserRouter>

            <Routes>

                <Route
                    path="/"
                    element={<LandingPage />}
                />

                <Route
             path="/login"
              element={
                <PublicRoute>
                <LoginPage />
               </PublicRoute>
               }
               />

                <Route
               path="/register"
             element={
              <PublicRoute>
               <RegisterPage />
               </PublicRoute>
                 }
                   />

               <Route
              path="/dashboard"
               element={
                 <ProtectedRoute>
                   <Dashboard />
                </ProtectedRoute>
                }
             />

             <Route
           path="/report/:id"
           element={
           <ProtectedRoute>
            <ReportDetails />
            </ProtectedRoute>
        }
         />

            </Routes>

        </BrowserRouter>
    );
}

export default App;