import React, { useEffect } from 'react'
import Tittle from '../../Components/owner/Tittle'
import { useState } from 'react'
import { assets, dummyDashboardData } from '../../assets/assets'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'; 

const Dashboard = () => {
  const {axios, isOwner, currency} = useAppContext();
  const [data ,setData] = useState({
    totalCars: 0,
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    recentBookings: [],
    monthlyRevenue: 0,
  })
  const DashboardCards = [
    {
      tittle:"Total cars",
      value:data.totalCars,
      icons:assets.carIconColored
    },
    {
      tittle:"Total Booking",
      value:data.totalBookings,
      icons:assets.listIconColored
    },
    {
      tittle:"Pending Booking",
      value:data.pendingBookings,
      icons:assets.cautionIconColored
    },
    {
      tittle:"Confirmed Booking",
      value:data.completedBookings,
      icons:assets.listIconColored
    }
  ]
  const fetchDashboard = async () => {
  try {
    const res = await axios.get('/api/owner/dashboard');
    if (res.data.success) {
      const apiData = res.data.data;

      setData({
        totalCars: apiData.totalCars,
        totalBookings: apiData.totalBooking,
        pendingBookings: apiData.pendingBooking,
        completedBookings: apiData.completedBooking,
        recentBookings: apiData.recentBooking,
        monthlyRevenue: apiData.monthlyRevenue,
      });

      toast.success("Dashboard loaded successfully");
    } else {
      toast.error(res.data.message);
    }
  } catch (error) {
    toast.error(error.message);
  }
};

  useEffect(()=>{
    if(isOwner){
      fetchDashboard()
      console.log("Updated data:", data);
    }
  },[])


  return (
    <div className='px-4 pt-10 md:px-10 flex-1'>

      <Tittle Tittle={"Admin Dashboard"} SubTittle={"Monitor overall platform performance including total cars, bookings, revenue and recent activities"}/>
      <div  className='grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-8 max-w-3xl'>
        {
          DashboardCards.map((card, index)=>(
            <div key={index} className='flex gap-2 items-center justify-between py-4 px-2 rounded-md border border-borderColor'>
              <div>
                <h1 className='text-xs text-gray-500'>{card.tittle}</h1>
                <p className='text-lg font-semibold'>{card.value}</p>
              </div>
              <div className='flex items-center justify-center h-10 w-10 bg-primary/10 rounded-full'>
                <img src={card.icons} alt="icons" className='h-4 w-4'/>
              </div>
            </div>
          ))
        }
      </div>
      <div className='flex flex-wrap items-start gap-7.5 mb-8 w-full'>
        {/* recent booking */}
        <div className='p-4 md:p-6  border border-borderColor rounded-md max-w-lg w-full'>
          <h1 className='text-lg font-medium'>Recent Booking </h1>
          <p className='text-gray-500'>Latest cosomer booking</p>
          {
            data.recentBookings.map((booking,index)=>(
              <div key={index} className='mt-4 flex items-center justify-between'>
                <div className='flex items-center gap-2'>
                  <div className='hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-primary/10'>
                    <img src={assets.listIconColored} alt="img" />
                  </div>
                  <div>
                    <p>{booking.car.brand} {booking.car.model}</p>
                    <p className='text-sm text-gray-500'>{booking.createdAt.split('T')[0]}</p>
                  </div>
                </div>
                <div className='flex items-center gap-2 font-medium'>
                  <p className='text-sm text-gray-500'>{currency} {booking.price}</p>
                  <p className='text-sm py-0.5 px-3 border border-borderColor rounded-full'>{booking.status}</p>
                </div>
              </div>
            ))
          }
        </div>
        {/* monthlyRevenue */}
        <div className='p-4 md:p-6  border border-borderColor rounded-md max-w-fit w-full'>
          <h1 className='text-lg font-medium'>Monthly revenue</h1>
          <p className='text-sm text-gray-500'>Revenue for currency month </p>
          <h1 className='text-3xl text-primary mt-6 font-semibold'>{currency}{data.monthlyRevenue}</h1>
        </div>
      </div>


    </div>
  )
}

export default Dashboard