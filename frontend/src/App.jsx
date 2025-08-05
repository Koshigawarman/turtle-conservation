// src/App.jsx
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Header from "./components/Header";
import EventProgramPage from "./pages/Event";
import CreateEvents from "./pages/CreateEvents";
import ShowEvent from "./pages/ShowEvent";
import EditEvent from "./pages/EditEvent";
import DeleteEvent from "./pages/DeleteEvent";

import EventView from "./pages/EventView";
import AddEventParticipants from "./pages/AddEventParticipents";
import EventBookingList from "./pages/EventBookingList";
import EditEventBooking from "./pages/EditEventBooking";
import DeleteEventBooking from "./pages/DeleteEventBooking";

import AdminLogin from "./pages/AdminLogin";
import AdminRegister from "./pages/AdminRegister";
import AdminDashboard from "./pages/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute"; // Import the ProtectedRoute component

import SaveMePage from "./pages/SaveMePage";

const App = () => {
  return (
    <>
      <Header />
      <Routes>
        {/* Admin routes */}
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/register" element={<AdminRegister />} />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Event routes */}
        <Route
          path="/events"
          element={
            <ProtectedRoute>
              <EventProgramPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/events/create"
          element={
            <ProtectedRoute>
              <CreateEvents />
            </ProtectedRoute>
          }
        />
        <Route
          path="/events/details/:id"
          element={
            <ProtectedRoute>
              <ShowEvent />
            </ProtectedRoute>
          }
        />
        <Route
          path="/events/edit/:id"
          element={
            <ProtectedRoute>
              <EditEvent />
            </ProtectedRoute>
          }
        />
        <Route
          path="/events/delete/:id"
          element={
            <ProtectedRoute>
              <DeleteEvent />
            </ProtectedRoute>
          }
        />

        {/* Event views and bookings */}
        <Route path="/eventViews" element={<EventView />} />
        <Route
          path="/eventViews/eventParticipants"
          element={<AddEventParticipants />}
        />
        <Route
          path="/eventBookingList"
          element={
            <ProtectedRoute>
              <EventBookingList />
            </ProtectedRoute>
          }
        />
        <Route
          path="/eventBookingList/edit/:id"
          element={
            <ProtectedRoute>
              <EditEventBooking />
            </ProtectedRoute>
          }
        />
        <Route
          path="/eventBookingList/delete/:id"
          element={
            <ProtectedRoute>
              <DeleteEventBooking />
            </ProtectedRoute>
          }
        />

        {/* SaveMe routes */}
        <Route path="/saveMes/*" element={<SaveMePage />} />

        {/* Home route */}
        <Route path="/" element={<Home />} />
      </Routes>
    </>
  );
};

export default App;
