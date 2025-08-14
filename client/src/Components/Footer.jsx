import React from 'react'
import { assets } from '../assets/assets'
import { motion } from 'motion/react';


const Footer = () => {
  return (
    <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6}} 
    className='px-6 mx:px-16 lg:px-24 xl:px-32 mt-60 text-sm text-gray-500'>
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className='flex flex-wrap justify-between gap-8 pb-6 border-borderColor border-b'>
                <div>
                    <motion.img 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    src={assets.logo} alt="logo" className='h-8 md:h-9' />
                    <motion.p
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                     className='max-w-80 mt-3'>
                        Primium carrental service with wide selection of luxury every day vichele for all your drivers need
                    </motion.p>
                    <motion.div 
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className='flex items-center gap-3 mt-6'>
                        {/* Instagram */}
                        <a href="#"><img src={assets.instagram_logo} alt="instagram" className='w-5 h-5'/></a>
                        {/* Facebook */}
                        <a href="#"><img src={assets.facebook_logo} alt="instagram" className='w-5 h-5'/></a>
                        {/* Twitter */}
                        <a href="#"><img src={assets.twitter_logo} alt="instagram" className='w-5 h-5'/></a>
                        {/* LinkedIn */}
                        {/* LinkedIn */}<a href="#"><img src={assets.gmail_logo} alt="instagram" className='w-5 h-5'/></a>
                    </motion.div>
                    
                </div>
            <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className='flex flex-wrap justify-between w-1/2 gap-8'>
                <div>
                    <p className='text-base font-medium text-gray-800 uppercase'>COMPANY</p>
                    <ul className='mt-3 flex flex-col gap-2 text-sm'>
                        <li><a href="#">Home</a></li>
                        <li><a href="#">Browse Cars</a></li>
                        <li><a href="#">List your cars</a></li>
                        <li><a href="#">About us</a></li>
                        
                    </ul>
                </div>
              
                <div>
                    <p className='text-base font-medium text-gray-800 uppercase'>Resource</p>
                    <ul className='mt-3 flex flex-col gap-2 text-sm'>
                        <li><a href="#">Help center</a></li>
                        <li><a href="#">Terms & service</a></li>
                        <li><a href="#">Privacy policy</a></li>
                        <li><a href="#">insurance</a></li>
                        
                    </ul>
                </div>
              
                <div>
                    <p className='text-base font-medium text-gray-800 uppercase'>Contact</p>
                    <ul className='mt-3 flex flex-col gap-2 text-sm'>
                        <li>141/2 , arumugam st,</li>
                        <li>Rathinapuri</li>
                        <li>Coimbatore - 27</li>
                        <li>+91 8840705883 , spkaran2121@gmail.com </li>
                        
                    </ul>
                </div>
            </motion.div>
              

        </motion.div>
            
            <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className='flex flex-col md:flex-row gap-2 items-center justify-between py-5'>
                <p>© {new Date().getFullYear()} CarRents. All rights reserved.</p>
                <ul className='flex items-center gap-4'>
                    <li><a href="#">Privacy</a> <span> |</span></li>
                    <li><a href="#">Terms</a> <span> | </span> </li>
                    <li><a href="#">Cookies</a></li>
                </ul>
            </motion.div>
    </motion.div>
  )
}

export default Footer