import React, { useEffect, useState } from 'react'
import Tittle from '../../Components/owner/Tittle'
import { assets, dummyCarData } from '../../assets/assets'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'


const ManageCars = () => {
  const {axios, currency, isOwner} = useAppContext()
    //const currency = import.meta.env.VITE_CURRENCY;
  const [cars, setCars] = useState([])
  
  const fetchOwnercars = async ()=>{
    try {
      const { data } = await axios.get('/api/owner/cars', {headers: {Authorization: `Bearer ${localStorage.getItem('token')}`,}});

      if(data.success){
        toast.success(data.message)
        setCars(data.cars); 
        console.log(data)

      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const toggleAvailable = async (carId)=>{
    try {
      const { data } = await axios.post('/api/owner/toggle-car',{carId}, {headers: {Authorization: `Bearer ${localStorage.getItem('token')}`,}});

      if(data.success){
        toast.success(data.message)
        fetchOwnercars()
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

    const deleteCar = async (carId)=>{
    try {
      const cofirm = window.confirm("are you sure you want to delete the car")
      if (!cofirm) return null
      const { data } = await axios.post('/api/owner/deletecar-car',{carId}, {headers: {Authorization: `Bearer ${localStorage.getItem('token')}`,}});

      if(data.success){
        toast.success(data.message)
        fetchOwnercars()
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }


  useEffect(()=>{
    isOwner && fetchOwnercars()
  },[])
  return (
    <div className='px-4 pt-10 md:px-10 w-full'>
      <Tittle Tittle={"Manage Cars"} SubTittle={"View all listed cars, update their details, or remove them from the booking platform"}/>
      <div className='max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6'>
        <table className='w-full border-collapse text-left text-sm text-gray-600'>
          <thead className='text-gray-500'>
            <tr>
              <th className='p-3 font-medium'>Car</th>
              <th className='p-3 font-medium max-md:hidden'>Category</th>
              <th className='p-3 font-medium'>Price</th>
              <th className='p-3 font-medium max-md:hidden'>Status</th>
              <th className='p-3 font-medium'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {
              cars.map((car, index)=>(
                <tr key={index} className='border-t border-borderColor'>
                  <td className='p-3 flex items-center gap-3'>
                    <img src={car.image} alt="" className='h-12 w-15 aspect-square rounded-md object-cover' />
                    <div className='max-md:hidden'>
                      <p className='font-medium'>{car.brand} {car.model}</p>
                      <p className='text-sx text-gray-500'>{car.seating_capacity} . {car.fuel_type}</p>
                    </div>
                  </td>
                  <td className='p-3 max-md:hidden'>{car.category}</td>
                  <td className='p-3'>{currency}{car.pricePerDay}</td>
                  <td className='p-3 max-md:hidden'>
                    <span className={`px-3 py-1 rounded-full text-xs ${car.isAvailable ? 'bg-green-100 text-green-500' : 'border-red-100 text-red-500'}`}>
                      {
                        car.isAvailable ? "Available" : "Unavailable"
                      }
                    </span>
                  </td>
                  <td className='flex items-center p-3'>

                    <img onClick = {()=> toggleAvailable(car._id)} src={car.isAvailable ? assets.eye_close_icon : assets.eye_icon} alt="" className='cursor-pointer'/>
                   
                    <img  onClick = {()=> deleteCar(car._id)} src={assets.delete_icon} alt="" className='cursor-pointer'/>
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

export default ManageCars