import React from 'react'
import NavbarMaid from '../../components/Maid/NavbarMaid'
import Sidebar from '../../components/Maid/Sidebar'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className='flex flex-col'>
      <NavbarMaid />
      <div className='flex'>
        <Sidebar />
        <Outlet />
      </div>
    </div>
  )
}

export default Layout
