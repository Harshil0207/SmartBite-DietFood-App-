import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from "react-router-dom";
// import Home from "./pages/Home";
import Customers from "./pages/Customers";
import Login from "./pages/Login";
import { AuthProvider } from "./context/AuthContext";
import useAuth from "./hooks/useAuth";
import Layout from "./components/Layout";
import { Toaster } from 'react-hot-toast';
import AddRecipe from "./pages/AddRecipe";
import Inventory from "./pages/Inventory";
import Calender from "./pages/Calender";
// import OurService from "./pages/OurService";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/customers" replace />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout>
                  <Outlet />
                </Layout>
              </ProtectedRoute>
            }
          >
            {/* <Route path="home" element={<Home />} /> */}
            <Route path="customers" element={<Customers />} />
            <Route path="add-recipe" element={<AddRecipe />} />
            <Route path="inventory" element={<Inventory />} />
            {/* <Route path="our-service" element={<OurService />} /> */}
            <Route path='calender' element={<Calender />} />
          </Route>
        </Routes>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
              fontWeight: '500',
              borderRadius: '12px',
              padding: '16px 20px',
            },
          }}
        />
      </Router>
    </AuthProvider>
  );
}

export default App;
