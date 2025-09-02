import Navbar from "./components/Navbar";
import { Outlet, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Login from "./components/Login";
import { ToastContainer } from "react-toastify";
import { useAppContext } from "./context/AppContext";

const App = () => {
  const { showLogin } = useAppContext();
  const isOwnPath = useLocation().pathname.startsWith("/owner");
  return (
    <>
      <ToastContainer />
      {showLogin && <Login />}
      {!isOwnPath && <Navbar />}
      <Outlet />

      {!isOwnPath && <Footer />}
    </>
  );
};

export default App;
