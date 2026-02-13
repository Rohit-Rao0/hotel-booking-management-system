import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./layout/Header";
import Footer from "./layout/Footer";

import { PrivateRoute, RoleRoute } from "./routes/ProtectedRoutes";

// PAGES
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Blogs from "./pages/Blogs";
import BlogDetails from "./pages/BlogDetails"; // ⭐ ADDED
import Contact from "./pages/Contact";
import Hotels from "./pages/Hotels";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BookingForm from "./pages/BookingForm";

// DASHBOARDS
import AdminDashboard from "./dashboards/AdminDashboard";
import AdminHotels from "./dashboards/AdminHotels";
import EmployeeDashboard from "./dashboards/EmployeeDashboard";
import UserDashboard from "./dashboards/UserDashboard";
import AdminUsers from "./dashboards/AdminUsers";
import AdminBookings from "./dashboards/AdminBookings";
import AdminBlogs from "./dashboards/AdminBlogs";

export default function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        {/* PUBLIC */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />

        {/* BLOGS */}
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:id" element={<BlogDetails />} /> {/* ⭐ ADDED */}

        <Route path="/contact" element={<Contact />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/admin/blogs" element={<AdminBlogs />} />

        <Route
          path="/admin/users"
          element={
            <PrivateRoute>
              <RoleRoute allowedRoles={["superadmin"]}>
                <AdminUsers />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        <Route
          path="/admin/bookings"
          element={
            <PrivateRoute>
              <RoleRoute allowedRoles={["superadmin"]}>
                <AdminBookings />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        {/* USER BOOK HOTEL */}
        <Route
          path="/book/:id"
          element={
            <PrivateRoute>
              <RoleRoute allowedRoles={["user"]}>
                <BookingForm />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        {/* ADMIN DASHBOARD */}
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <RoleRoute allowedRoles={["superadmin"]}>
                <AdminDashboard />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        {/* ADMIN HOTEL MANAGEMENT */}
        <Route
          path="/admin/hotels"
          element={
            <PrivateRoute>
              <RoleRoute allowedRoles={["superadmin"]}>
                <AdminHotels />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        {/* EMPLOYEE DASHBOARD */}
        <Route
          path="/employee"
          element={
            <PrivateRoute>
              <RoleRoute
                allowedRoles={["manager", "receptionist", "waiter", "cook"]}
              >
                <EmployeeDashboard />
              </RoleRoute>
            </PrivateRoute>
          }
        />

        {/* USER DASHBOARD */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <RoleRoute allowedRoles={["user"]}>
                <UserDashboard />
              </RoleRoute>
            </PrivateRoute>
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}
