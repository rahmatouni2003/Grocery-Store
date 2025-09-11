import React from 'react'

function Banner(props) {
  return (
    <div className=' h-[50vh] mt-25 flex justify-center items-center bg-center bg-cover relative'
    style={{backgroundImage : `url(${props.bgImage}) `}}
    >
        <h2 className='md:text-5xl text-3xl text-zinc-800 bg-white p-5 rounded-xl font-bold z-10'>{props.title}</h2>
        <div className='bg-black/50 absolute inset-0'></div>
    </div>
  )
}

export default Banner