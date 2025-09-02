import React, { useEffect } from "react";
import NavbarOwner from "../../components/owner/NavbarOwner";
import SideBar from "../../components/owner/SideBar";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { useAppContext } from "../../context/AppContext";
const Layout = () => {
  const { isOwner, navigate } = useAppContext();

  useEffect(() => {
    if (!isOwner) {
      navigate("/");
    }
  }, [isOwner]);
  return (
    <>
      <ToastContainer />
      <div className="flex flex-col">
        <NavbarOwner />
        <div className="flex">
          <SideBar />
          <Outlet />
        </div>
      </div>
    </>
  );
};

export default Layout;
