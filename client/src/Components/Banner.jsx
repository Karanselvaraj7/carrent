import React from 'react'
import { assets } from '../assets/assets'
import { motion } from 'motion/react';

const Banner = () => {
  return (
    <motion.div 
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6}}
    className='flex flex-col md:flex-row items-center md:items-start 
    justify-between px-4 sm:px-6 md:px-10 lg:px-14 pt-10 
    bg-gradient-to-r from-[#0558FE] to-[#A9CFFF] 
    mx-auto max-w-screen-xl rounded-2xl overflow-hidden'>

    <div className='text-white text-center md:text-left'>
        <h2 className='text-3xl font-medium'>Do you own a luxury car?</h2>
        <p className='mt-2'>Showcase your vehicle effortlessly by listing it on CarRental.</p>
        <p className='max-w-md mx-auto md:mx-0'>
            We take care of insurance, driver verification, and secure payments —
            so you can earn passive income, stress-free.
        </p>
        <motion.button 
        whileHover={{scale: 1.25}}
        whileTap={{scale: 0.95}}
        className='px-6 py-2 bg-white hover:bg-slate-100 transition-all text-primary
            rounded-lg text-sm mt-4 cursor-pointer'>
            List your car
        </motion.button>
    </div>

    <motion.img     
    initial={{ opacity: 0, x: 50 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6, delay: 0.4}}
    src={assets.banner_car_image} alt="car" className='max-h-45 mt-10'/>
</motion.div>

    
  )
}

export default Banner