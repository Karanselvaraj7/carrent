import React from 'react'

const Tittle = ({Tittle, SubTittle}) => {
  return (
    <>
      <h1 className='font-medium text-3xl'>{Tittle}</h1>  
      <p className='text-sm md:text-base text-gray-500 mt-2 max-w-156'>{SubTittle}</p>
    </>
  )
}

export default Tittle