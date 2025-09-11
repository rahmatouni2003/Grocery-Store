import React from 'react'
import { FaHeart } from 'react-icons/fa'
import { FaPlus } from 'react-icons/fa6'
import Button from '../Button/Button'
function Cards(props) {
  return (
    <div className='bg-zinc-100 p-5 rounded-xl' >
        <div className='flex justify-between'>
            <span className='text-3xl text-zinc-400'>< FaHeart/> </span>
            <button className="bg-gradient-to-b from-orange-400 to-orange-500 text-white px-4 py-3 text-xl rounded-lg">
                <FaPlus/>
            </button>
        </div>
        <div className='w-full'>
            <img src={props.image} alt="" className='w-full h-full object-contain' />
        </div>
        <div className='text-center' >
            <h3 className='text-2xl font-semibold'>{props.title}</h3>
            <p className='text-2xl font-bold mt-4 mb-3'>{props.price}</p>
           <Button content="Shop Now"/>
        </div>
    </div>
  )
}

export default Cards