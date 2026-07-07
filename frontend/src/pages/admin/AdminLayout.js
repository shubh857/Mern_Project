import React from 'react'
import AdminSidebar from '../../components/AdminSidebar'
import { Outlet } from 'react-router-dom'

const AdminLayout = () => {
  return (
    <>
    <div className='d-flex'>
      <div>
      <AdminSidebar />
      </div>
      <div className='flex-grow-1 p-3'>
        <Outlet />
      </div>
    </div>
    </>
  )
}

export default AdminLayout