import React, { useState } from 'react'
import Tittle from '../../Components/owner/Tittle'
import { assets } from '../../assets/assets'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'; 
const AddCar = () => {


  
    const {axios, isOwner, currency} = useAppContext();

  
  const currentYear = new Date().getFullYear();
 // const currency = import.meta.env.VITE_CURRENCY;
  const [image, setImage] = useState(null)
  const [car, setCar] = useState({
    brand : '',
    model : '',
    year : '',
    pricePerDay : '',
    category : '',
    transmission : '',
    fuel_type : '',
    seating_capacity : '',
    location : '',
    description : '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const onSubmitHandler = async (e)=>{
    e.preventDefault()
    if(isLoading) return null
    setIsLoading(true)
    try {
      const formData = new FormData();
      formData.append('image', image);
      //formData.append('carDat', JSON.stringify(car));
      formData.append('carData', JSON.stringify(car)); // fixed spelling

      const { data } = await axios.post('/api/owner/add-car', formData)
      if(data.success){
        toast.success(data.message)
        setImage(null)
        setCar({
              brand : '',
              model : '',
              year : '',
              pricePerDay : '',
              category : '',
              transmission : '',
              fuel_type : '',
              seating_capacity : '',
              location : '',
              description : '',
        })
      }else{
         toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    } finally{
      setIsLoading(false)
    }
  }

  return (
    <div className='px-4 pt-10 md:px-10 flex-1'>
      <Tittle Tittle={"Add New Car"} SubTittle={"Fill in details to list a new car for booking, including pricing, availability, and car specifications"}/>
      <form onSubmit={onSubmitHandler} className='flex flex-col gap-5 text-gray-500 text-sm mt-6 max-w-xl'>
        {/* car image */}
        <div className='flex gap-2 items-center width-full'>
          <label htmlFor="car-image">
            <img src={image ? URL.createObjectURL(image) : assets.upload_icon} alt="" className='h-14 rounded cursor-pointer'/>
            <input type="file" id="car-image" accept="image/*" hidden onChange={(e) => setImage(e.target.files[0])}/>
          </label>
          <p className='text-sm text-gray-500'>Upload a picture of your car</p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
          <div className="flex flex-col w-full">
            <label htmlFor="">Brand</label>
            <input type="text" placeholder='eg. BMW, Mercedes, Audi...' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' 
                   value={car.brand} onChange={e=> setCar({...car, brand: e.target.value})}/>
          </div>
          <div className="flex flex-col w-full">
            <label htmlFor="">Model</label>
            <input type="text" placeholder='e.g. X5, E-Class, M4...' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' 
                   value={car.model} onChange={e=> setCar({...car, model: e.target.value})}/>
          </div>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6'>
          <div className="flex flex-col w-full">
            <label htmlFor="">Year</label>
            <input type="text" placeholder={currentYear} required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' 
                   value={car.year} onChange={e=> setCar({...car, year: e.target.value})}/>
          </div>
          <div className="flex flex-col w-full">
            <label htmlFor="">Daily Price {currency}</label>
            <input type="text" placeholder='100' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' 
                   value={car.pricePerDay} onChange={e=> setCar({...car, pricePerDay: e.target.value})}/>
          </div>
          <div className="flex flex-col w-full">
            <label htmlFor="">Category</label>
            <select name="" id="" value={car.category} onChange={e=> setCar({...car, category: e.target.value})} placeholder='Sedan' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="XUV">XUV</option>
              <option value="hybrid">hybrid</option>
            </select>
          </div>
          <div className="flex flex-col w-full">
            <label htmlFor="">Transmission</label>
            <select name="" id="" value={car.transmission} onChange={e=> setCar({...car, transmission: e.target.value})} placeholder='Automatic' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
              <option value="select transmission">select transmission</option>
              <option value="Manual">Manual</option>
              <option value="Automatic">Automatic</option>
              <option value="semi-Automatic">semi-Automatic</option>
            </select>
          </div>

            
           <div className="flex flex-col w-full">
            <label htmlFor="">Fual type</label>
            <select name="" id="" value={car.fuel_type} onChange={e=> setCar({...car, fuel_type: e.target.value})} placeholder='eg.Petrol' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none'>
              <option value="select fual type">select fual type</option>
              <option value="Pertol">Pertol</option>
              <option value="Gas">Gas</option>
              <option value="Diesal">Diesal</option>
              <option value="hybrid">Hybrid</option>
            </select>
          </div>
          <div className="flex flex-col w-full">
            <label htmlFor="">Seating Capacity</label>
            <input type="text" placeholder='4 seat' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' 
                   value={car.seating_capacity} onChange={e=> setCar({...car, seating_capacity: e.target.value})}/>
          </div>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 gap-6'>
          <div className="flex flex-col w-full">
            <label htmlFor="">Location</label>
            <input type="text" placeholder='eg. San Francisco, CA' required className='px-3 py-2 mt-1 border border-borderColor rounded-md outline-none' 
                   value={car.location} onChange={e=> setCar({...car, location: e.target.value})}/>
          </div>
        </div>
        
          <div className="flex flex-col w-full">
            <label htmlFor="">Description</label>
            <textarea type="text" rows={5} placeholder='Describe your car, its condition, and any notable details...' required className='px-3 py-2 mt-1  border border-borderColor rounded-md outline-none' 
                   value={car.description} onChange={e=> setCar({...car, description: e.target.value})}></textarea>
          </div>
        <button className='flex items-center gap-2 px-4 py-2.5 mt-4 bg-primary text-white rounded-md font-medium w-max cursor-pointer'>
        <img src={assets.tick_icon} alt="" /> { isLoading? 'Listing...': 'List your car'}</button>
      </form>
    </div>
  )
}

export default AddCar