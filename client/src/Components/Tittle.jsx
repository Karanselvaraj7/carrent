import React from 'react'

function Tittle({Tittle, subTittle, align}) {
  return (
    <div className={`justify-center items-center flex-col flex text-center
    ${align === "left" && "md:items-start md:text-left"}`}>
        <h1 className='font-semibold text-4xl md:text-[40px]'>{Tittle}</h1>
        <p className='text-sm md:text-base text-gray-500/90 mt-2 max-w-156'>{subTittle}</p>
    </div>
  )
}

export default Tittle