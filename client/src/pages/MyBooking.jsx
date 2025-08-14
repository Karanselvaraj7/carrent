import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import Tittle from '../Components/Tittle'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'
import { motion } from 'motion/react';

const MyBooking = () => {
  const {axios, user, currency } = useAppContext();
  const [bookings, setBooking] = useState([])
  //const currency = import.meta.env.VITE_CURRENCY;
  const fetchMyBooking = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("No token found. Please log in.");
      return;
    }

    const { data } = await axios.get('/api/booking/user', {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    if (data.success) {
      console.log(data);
      setBooking(data.bookings);
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error(error.response?.data?.message || error.message);
  }
};

  useEffect(()=>{
    console.log(user)
     fetchMyBooking()
  },[user])
  return (
    <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6}}
    className='px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 text-sm max-w-7xl'>
      <Tittle Tittle={"My Booking"} subTittle={"View and manage your all booking"} align={"left"}/>
      <motion.div>
        {
          bookings.map((booking, index)=>(
            <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{delay:0.1 * index , duration: 0.6}}
            
            key={booking._id} className='grid grid-cols-1 md:grid-cols-4 gap-6 p-6 border border-borderColor rounded-lg mt-5 first:mt-12'>
              {/* car image and info */}
              <div className='md:col-span-1'>
                <div className='rounded-md overflow-hidden mb-3'>
                  <img src={booking.car.image} alt="" className='w-full h-auto aspect-video object-cover' />
                </div>
                <div className='mt-2 p-3'>
                  <p className='text-lg font-medium mt-2'>{booking.car.brand} {booking.car.model}</p>
                  <p className='text-gray-500'>{booking.car.year} . {booking.car.category} . {booking.car.location}</p>
                </div>

                
              </div>
              {/* bookinginfo */}
              <div className='md:col-span-2'>
                <div className="flex items-center gap-2">
                  <p className='px-3 py-1.5 bg-light rounded'>Booking # {index += 1}</p>
                  <p className={`px-3 py-1 text-xs rounded-full ${booking.status === 'confirmed' ? 'bg-green-400/15 text-green-600' : 'bg-red-400/15 text-red-600'}`}>{booking.status}</p>
                </div>
                <div className='flex items-start gap-2 mt-3'>
                  <img src={assets.calendar_icon_colored} alt="" className='w-4 h-4 mt-1'/>
                  <div>
                    <p className='text-gray-500'>Rental period </p>
                    <p>{booking.pickupDate.split('T')[0]} To {booking.returnDate.split('T')[0]} </p>
                  </div>
                </div>
                <div className='flex items-start gap-2 mt-3'>
                  <img src={assets.location_icon_colored} alt="" className='w-4 h-4 mt-1'/>
                  <div>
                    <p className='text-gray-500'>Pich-up Location </p>
                    <p>{booking.car.location}</p>
                  </div>
                </div>
                <div className='flex items-start gap-2 mt-3'>
                  <img src={assets.location_icon_colored} alt="" className='w-4 h-4 mt-1'/>
                  <div>
                    <p className='text-gray-500'>Pich-up Location </p>
                    <p>Coimbatore</p>
                  </div>
                </div>  
              </div>
              {/* price */}
              <div className='md:col-span-1 flex flex-col justify-between gap-6'>
                <div className='text-sm text-gray-500 text-right'>
                  <p className='text-gray-500'>Total price</p>
                  <h1 className= 'text-2xl font-semibold text text-primary'> {currency}{booking.price}</h1>
                  <p className='text-gray-500'>Booked on {booking.createdAt.split('T')[0]}</p>
                </div>
              </div>
            </motion.div>
          ))
        }
      </motion.div>
    </motion.div>
  )
}

export default MyBooking