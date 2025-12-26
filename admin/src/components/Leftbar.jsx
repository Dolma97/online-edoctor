import React, { useContext } from 'react'
import { AdminsContext } from '../context/AdminsContext'
import { NavLink } from 'react-router-dom'

const leftbar = () => {

    const {amToken} = useContext(AdminsContext)
  return (
    <div>
      {
        amToken && <ul>
          <NavLink>
            <p>Dashboard</p>
          </NavLink>
          <NavLink>
            <p><Appointments></Appointments></p>
          </NavLink>
          <NavLink>
            <p>Add new doctor</p>
          </NavLink>
          <NavLink>
            <p>Doctor list</p>
          </NavLink>
        </ul>
      }

    </div>
  )
}

export default leftbar