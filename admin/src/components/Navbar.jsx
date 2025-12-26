import React, { useContext } from "react";
import logo from "../assets/logo.png";
import { AdminsContext } from "../context/AdminsContext";
import {Navigate, useNavigate} from 'react-router-dom'

const Navbar = () => {
  const { adToken, setAdToken } = useContext(AdminsContext);

  const navigationto = useNavigate()

  const logingout = () => {
    navigationto('/')
    adToken && setAdToken('')
    adToken && localStorage.removeItem('adToken')

  }

  return (
    <div className="flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white">
      <div className="flex items-center gap-2 text-xs">
        <img className="w-36 sm:w-40 cursor-pointer" src={logo} alt="" />
        <p className="border px-2.3 py-0.5 rounded-full border-gray-500 text-gray-600 ">{adToken ? "Admin" : "Doctor"}</p>
      </div>
      <button onClick={logingout} className="bg-primary text-white text-sm px-10 py-2 rounded-full">Logout</button>
    </div>
  );
};

export default Navbar;
