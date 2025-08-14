import React, { useState } from 'react'
import Navbar from './Components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import CarDetails from './pages/CarDetails';
import Cars from './pages/Cars';
import MyBooking from './pages/MyBooking';
import Footer from './Components/Footer';
import Layout from './pages/owner/Layout';
import Dashboard from './pages/owner/Dashboard';
import AddCar from './pages/owner/AddCar'; 
import ManageCars from './pages/owner/ManageCars'; 
import ManageBookings from './pages/owner/ManageBookings'
import Login from './Components/Login';
import { Toaster } from 'react-hot-toast'
import { useAppContext } from './context/AppContext';


const App = () => {
  //const [showLogin , SetShowLogin] = useState(false)
  const isOwenerPath = useLocation().pathname.startsWith('/owner')
  const { showLogin } = useAppContext();
  return (
    <>
    <Toaster />
     {showLogin && <Login />} 
{/* // ✅ Fix here */}
     {!isOwenerPath && <Navbar />}

      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/car-details/:id' element={<CarDetails/>}/>
        <Route path='/cars' element={<Cars/>}/>
        <Route path='/my-bookings' element={<MyBooking/>}/>
        <Route path='/owner' element={<Layout/>} >
          <Route index element={<Dashboard/>}/>
          <Route path='add-car' element={<AddCar/>}/>
          <Route path='manage-cars' element={<ManageCars />}/>
          <Route path='manage-bookings' element={<ManageBookings />}/>
        </Route>
      </Routes>
      
      {!isOwenerPath && <Footer />}
    </>
  )
}

export default App