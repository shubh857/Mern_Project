import React, { useContext } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { AuthContext } from '../context/AuthContext'

const AdminSidebar = () => {

  const {logout} = useContext(AuthContext)

  const navigate = useNavigate()
 
  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <>
      <div className='p-3 vh-100'>

        <h3 className='text-light text-center mb-4 dashboard2'>
          Dashboard
        </h3>

        <ul className='list-unstyled'>

          <li className='mb-2 userss'>
            <NavLink
              to='/admin/users'
              className='btn users text-light  w-100 text-start'
            >
              Users
            </NavLink>
          </li>

          <li className='dropdown mb-5 userss'>
            <button
              className='btn dropdown-toggle w-100 text-start products'
              data-bs-toggle='dropdown'
            >
              Products
            </button>

            <ul className='dropdown-menu w-100 add'>
              <li className='dpdn'>
                <NavLink
                  to='/admin/add-product'
                  className='dropdown-item'
                >
                  Add Product
                </NavLink>
              </li>

              <li className='dpdn'>
                <NavLink
                  to='/admin/manage-product'
                  className='dropdown-item'
                >
                  Manage Product
                </NavLink>
              </li>
            </ul>
          </li>

        </ul>
        <div>
        <button className='btn text-light mt-5 dashbutton' onClick={handleLogout}>Logout</button>
        </div>

      </div>
    </>
  )
}

export default AdminSidebar