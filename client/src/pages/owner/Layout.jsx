import React, { useEffect, useContext } from 'react'
import { assets, dummyDashboardData } from '../../assets/assets';
import SideBar from '../../Components/owner/Sidebar';
import NavbarOwner from '../../Components/owner/NavbarOwner'
import { Outlet } from 'react-router-dom';
import { AppContext } from '../../context/AppContext';

const Layout = () => {
  const { isOwner, navigate } = useContext(AppContext); // <-- fix here
 
  useEffect(() => {
    if (!isOwner) {
      navigate('/');
    }
  }, [isOwner, navigate]);

  return (
    <div className='flex flex-col'>
      <NavbarOwner />
      <div className='flex'>
        <SideBar />
        <Outlet />
      </div>
    </div>
  )
}

export default Layout;
