import Header from "./components/Header";
import Navigation from "./components/Navigation";
import HomePage from "./pages/HomePage";
import { Route, Routes } from "react-router-dom";
import MovieDetails from "./pages/MovieDetails";
import AddMovie from "./pages/admin/AddMovie";
import ShowsByMovie from "./pages/ShowsByMovie";
import AllMovies from "./pages/AllMovies";
import Theatres from "./pages/Theatres";
import ShowsByTheatre from "./pages/ShowsByTheatre";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminProtectedRoute from "./components/admin/AdminProtectedRoute";
import CustomerGuestRoute from "./components/CustomerGuestRoute";
import CustomerProtectedRoute from "./components/CustomerProtectedRoute";
import AdminGuestRoute from "./components/admin/AdminGuestRoute";
import AdminLayout from "./components/admin/AdminLayout";
import SeatLayout from "./pages/SeatLayout";
import Checkout from "./pages/Checkout";
import BookingDetails from "./pages/BookingDetails";
import Profile from "./pages/Profile";
import MyBookings from "./pages/MyBookings";

function App() {
  return <Routes>
    <Route
      path="/"
      element={<HomePage />}
    />
    <Route
      path="/movies/:movieId"
      element={<MovieDetails />}
    />
    <Route
      path="/shows/movie/:movieId"
      element={<ShowsByMovie />}
    />
    <Route
      path="/movies/all"
      element={<AllMovies />}
    />
    <Route
      path="/theatres"
      element={<Theatres />}
    />
    <Route
      path="/shows/theatre/:theatreId"
      element={<ShowsByTheatre />}
    />
    <Route
      path="/seats/:showId"
      element={<SeatLayout />}
    />

    <Route
      path="/checkout"
      element={
        <CustomerProtectedRoute>
          <Checkout />
        </CustomerProtectedRoute>
      }
    />


    <Route
      path="/booking/:bookingId"
      element={
        <CustomerProtectedRoute>
          <BookingDetails />
        </CustomerProtectedRoute>
      }
    />

    <Route
      path="/profile"
      element={
        <CustomerProtectedRoute>
          <Profile />
        </CustomerProtectedRoute>
      }
    />

    <Route
      path="/myBookings"
      element={
        <CustomerProtectedRoute>
          <MyBookings />
        </CustomerProtectedRoute>
      }
    />

    <Route
      path="/login"
      element={
        <CustomerGuestRoute>
          <Login />
        </CustomerGuestRoute>
      }
    />
    <Route
      path="/register"
      element={
        <CustomerGuestRoute>
          <Register />
        </CustomerGuestRoute>
      }
    />

    {/* Admin Routes */}
    {/* Public admin login */}
    <Route
      path="/admin/login"
      element={
        <AdminGuestRoute>
          <AdminLogin />
        </AdminGuestRoute>
      }

    />

    {/* Protected admin pages */}
    <Route
      path="/admin"
      element={
        <AdminProtectedRoute>
          <AdminLayout />
        </AdminProtectedRoute>
      }
    >
      <Route path="movies/new" element={<AddMovie />} />

      {/* Add future admin pages here */}
    </Route>

  </Routes>
}

export default App;