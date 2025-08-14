import React from 'react'
import { assets, cityList } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
const CarCard = ({car}) => {
    const currency = import.meta.env.VITE_CURRENCY
    const navigate = useNavigate()
  return (
    <div className={`group rounded-xl overflow-hidden shadow-lg hover:translate-y-1 transition-all duration-500 cursor-pointer ${car._id}`}
    onClick={()=>{navigate(`/car-details/${car._id}`); scrollTo(0,0)}}>
        <div className='relative overflow-hidden h-48'>
            <img src={car.image} alt="Car Imager" className='w-full h-full object-cover transition-transform duration-500 group-hover:scale-105'/>
            {car.isAvaliable && <p className='absolute top-4 left-4 bg-primary/90 text-white text-xs px-2.5 py-1 rounded-full'> Available Now</p>}
            <div className='absolute bottom-4 right-4 bg-black/80 blackdrop-blur-sm text-white py-3 px-2 rounded-lg'>
            <span className='font-semibold'>{currency}{car.pricePerDay}</span>
            <span className='text-sm text-white/80'> / day</span>
            </div>
        </div>
        <div className='p-4 sm:p-5'>
             <div className='flex justify-between items-start mb-2'>
                <div>
                  <h3 className='text-lg font-medium'>{car.brand} {car.model}</h3>
                 <p className='text-muted-foregroung text-sm'>{car.category} . {car.year}</p>
                </div>
             </div>
             <div className='mt-4 grid grid-cols-2 gap-y-2 text-gray-600'>
               <div className='flex items-center text-sm text-muted-foregroung'>
                 <img src={assets.users_icon} alt="user" className='h-4 mr-2' />
                 <span>{car.seating_capacity} Seats</span>
               </div>
               <div className='flex items-center text-sm text-muted-foregroung'>
                 <img src={assets.fuel_icon} alt="user" className='h-4 mr-2' />
                 <span>{car.fuel_type}</span>
               </div>
               <div className='flex items-center text-sm text-muted-foregroung'>
                 <img src={assets.car_icon} alt="user" className='h-4 mr-2' />
                 <span>{car.transmission}</span>
               </div>
               <div className='flex items-center text-sm text-muted-foregroung'>
                 <img src={assets.location_icon} alt="user" className='h-4 mr-2' />
                 <span>{car.location} Seats</span>
               </div>
             </div>
        </div>
    </div>
  )
}

export default CarCard