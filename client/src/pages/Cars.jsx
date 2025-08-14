import React, { useEffect, useState } from 'react'
import Tittle from '../Components/Tittle'
import { assets, dummyCarData } from '../assets/assets'
import CarCard from '../Components/CarCard';
import { useSearchParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';
import { motion } from 'motion/react';
const Cars = () => {
  //get search params from url
  

  const [searchParams] = useSearchParams()
  const pickupLocation = searchParams.get('pickupLocation')
  const pickupDate = searchParams.get('pickupDate')
  const returnDate = searchParams.get('returnDate')
  const {cars, axios} = useAppContext()
  const [input, setInput] = useState('');
  const isSearchData = pickupLocation && pickupDate && returnDate
  const [filteredCars, setFilteredCars] = useState([])
  const applyFilter = async ()=>{
    try {
      if(input === ''){
        setFilteredCars(cars)
        return null
      }
      const filtered = cars.slice().filter((car) => { 
        return car.brand.toLowerCase().includes(input.toLowerCase()) ||
        car.model.toLowerCase().includes(input.toLowerCase()) ||
        car.category.toLowerCase().includes(input.toLowerCase()) ||
        car.transmission.toLowerCase().includes(input.toLowerCase());
      });
      setFilteredCars(filtered)
    } catch (error) {
      console.log(error.message)
    }
  }
const searchCarAvailability = async () => {
  try {
    const { data } = await axios.post("/api/booking/check-availability", {
      location: pickupLocation,
      pickupDate,
      returnDate
    });

    if (data.success) {
      setFilteredCars(data.cars);
      if (data.cars.length === 0) {
        toast("There is no car available");
      }
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error(error.message);
  }
};

useEffect(() => {
  if (isSearchData) searchCarAvailability();
}, [pickupLocation, pickupDate, returnDate]);
useEffect(()=>{
  cars.length >0 && !isSearchData && applyFilter()
},[input, cars])

  return (
    <div>
      <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6,ease:'easeOut'}} 
      className='flex flex-col items-center py-20 bg-light max-md:px-4 '>
        <Tittle Tittle={'Available Cars'} subTittle={'Browse our selection of premium vehicles available for your next adventure '}/>
        <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{delay:0.3, duration: 0.6}} 
        className='flex items-center bg-white px-4 mt-6 max-w-140 w-full h-12 rounded-full shadow'>
          <img src={assets.search_icon} alt="" className='w-4.5 h-4.5 mr-2 ' />
          <input onChange = {(e)=> setInput(e.target.value)} value={input} type="text" placeholder='Search by make, model, or features'
          className='w-full h-full outline-none text-gray-500' />
          <img src={assets.filter_icon} alt="" className='w-4.5 h-4.5 ml-2 ' />
        </motion.div>
      </motion.div>
      <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{delay:0.6, duration: 0.6}} 
      className='px-6 md:px-16 lg:px-24 xl:px-32 mt-10'>
        <p className='text-gray-500 xl:px-20 max-w-7xl mx-auto'> Showing {filteredCars.length} Cars </p>
        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto'>
          {
            filteredCars.map((car,index)=>
              <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{delay:0.1 * index , duration: 0.6}} 
              key={index}>
                <CarCard car={car}/>
              </motion.div>
            )
          }
        </div>
      </motion.div>
    </div>
  )
}

export default Cars