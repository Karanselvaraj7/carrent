import React, { useState } from 'react'
import { dummyMyBookingsData } from '../../assets/assets';
import Tittle from '../../Components/owner/Tittle';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const ManageBookings = () => {
  const {axios, currency} = useAppContext()
  //const currency = import.meta.env.VITE_CURRENCY;
  const [booking, setBookings] = useState([])
  const fetchbookingcar = async ()=>{
    try {
      
      const {data} = await axios.get('/api/booking/owner',{headers: {Authorization: `Bearer ${localStorage.getItem('token')}`,}});
      if(data.success){
        setBookings(data.bookings)
        console.log(data)
      }else{
        toast.error(data.message)
      
      }
          
    } catch (error) { 
      toast.error(error.message)
    }
  }
    const changebookingstatus = async (bookingId, status) => {
  try {
    console.log("Updating booking:", bookingId, status);
    const { data } = await axios.post(
      '/api/booking/chagestatus',
      { bookingId, status }, // <-- body
      { headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } } // <-- config
    );

    if (data.success) {
      toast.success(data.message);
      fetchbookingcar();
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error(error.message);
  }
};

  useState(()=>{
    fetchbookingcar()
  },[])
  return (
    <div className='px-4 pt-10 md:px-10 w-full'>
      <Tittle Tittle={"Manage Bookings"} SubTittle={"Track all customer bookings, approve or cancel requests, and manage booking statuses"}/>
      <div className='max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6'>
        <table className='w-full border-collapse text-left text-sm text-gray-600'>
          <thead className='text-gray-500 gap-6'>
            <tr>
              <th className='p-3 font-medium'>Car</th>
              <th className='p-3 font-medium max-md:hidden'>Date Range</th>
              <th className='p-3 font-medium'>Total</th>
              <th className='p-3 font-medium max-md:hidden'>Status</th>
              <th className='p-3 font-medium'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {
              booking.map((booking, index)=>(
                <tr key={index} className='border-t border-borderColor'>
                  <td className='p-3 flex items-center gap-3'>
                      <img src={booking.car?.image} alt={`${booking.car?.brand} ${booking.car?.model}`} className='h-12 w-15 aspect-square rounded-md object-cover'/>
                      <p className='max-md:hidden font-medium'>{booking.brand} {booking.model}</p>
                  </td>
                  <td className='p-3 max-md:hidden'>{booking.pickupDate.split('T')[0]} To {booking.returnDate.split('T')[0]}</td>
                  <td className='p-3'>{currency}{booking.price}</td>
                  <td className='p-3 max-md:hidden'>
                    <span className={`bg-gray-100 px-3 py-1 rounded-full text-sx `}>
                      Offline
                    </span>
                  </td>
                  <td className=' p-3'>
                    {
                      booking.status === 'pending' ?(
                        <select onChange = {e=> changebookingstatus(booking._id, e.target.value)} value={booking.status} className='px-2 py-1.5 mt-1 text-gray-500 border-borderColor border rounded-md outline-none'>
                          <option value="pending">pending</option>
                          <option value="canceled">canceled</option>
                          <option value="confirmed">confirmed</option>
                        </select>
                      ) : (
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${booking.status === 'confirmed' ? 'bg-green-100 text-green-500' : 'bg-red-100 text-red-500'}`}>
                          {booking.status}
                        </span>
                      )
                    
                    }
                  </td>
                </tr>
                 
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default ManageBookings