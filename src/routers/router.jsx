import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import CarDetails from "../pages/CarDetails";
import Cars from "../pages/Cars";
import MyBookings from "../pages/MyBookings";
import Layout from "../pages/owner/Layout";
import Dashboard from "../pages/owner/Dashboard";
import AddCar from "../pages/owner/AddCar";
import ManageCars from "../pages/owner/ManageCars";
import ManageBookings from "../pages/owner/ManageBookings";
import { AppProvider } from "../context/AppContext";
import ProtectRoutes from "./ProtectRoutes";
import Error from "../components/Error";
const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <AppProvider>
        <App />
      </AppProvider>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "car-details/:id",
        element: <CarDetails />,
      },
      {
        path: "cars",
        element: <Cars />,
      },
      {
        path: "my-bookings",
        element: (
          <ProtectRoutes>
            <MyBookings />
          </ProtectRoutes>
        ),
      },
    ],
  },
  {
    path: "/owner",
    element: (
      <AppProvider>
        <Layout />
      </AppProvider>
    ),
    children: [
      {
        index: true,
        element: (
          <ProtectRoutes>
            <Dashboard />
          </ProtectRoutes>
        ),
      },
      {
        path: "add-car",
        element: <AddCar />,
      },
      {
        path: "manage-cars",
        element: <ManageCars />,
      },
      {
        path: "manage-bookings",
        element: <ManageBookings />,
      },
    ],
  },
  {
    path: "*",
    element: <Error />,
  },
]);

export default router;
