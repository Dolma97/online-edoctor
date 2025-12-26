import React, { useContext } from 'react';
import { AdminsContext } from '../context/AdminsContext';
import { NavLink } from 'react-router-dom';

const Leftside = () => {
  const { adToken } = useContext(AdminsContext);

  return (
    <div className='min-h-screen bg-white border-r'>
      {adToken && (
        <ul className='text-[#515151] mt-5'>
          <NavLink
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''
              }`
            }
            to={'/dashboard-admin'}
          >
            <p>Dashboard</p>
          </NavLink>

          <NavLink
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''
              }`
            }
            to={'/appointment-list'}
          >
            <p>Appointments</p>
          </NavLink>

          <NavLink
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''
              }`
            }
            to={'/add-doctorfeature'}
          >
            <p>Add new doctor</p>
          </NavLink>

          <NavLink
            className={({ isActive }) =>
              `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${
                isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''
              }`
            }
            to={'/doc-list'}
          >
            <p>Doctor list</p>
          </NavLink>
        </ul>
      )}
    </div>
  );
};

export default Leftside;