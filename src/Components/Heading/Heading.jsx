import React from 'react'

function Heading(props) {
  return (

            <div className='mx-auto w-fit'>
                <h2 className='text-zinc-800 md:text-5xl text-[2.5rem] font-bold'> <span className='text-orange-500'>{props.hilighting}</span> {props.heading}</h2>
                <div className='w-34 h-1 md:mt-6 mt:4 bg-orange-500 ml-auto'></div>
            </div>
    
  )
}

export default Heading