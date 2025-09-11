import React from 'react'
import Heading from '../Heading/Heading'
import basket from '../../assets/images/basket-full-vegetables.png'
import { FaHeart, FaLeaf, FaSeedling, FaShieldAlt } from "react-icons/fa";
function Values() {
    const Leftvalues = value.slice(0,2).map(item=>{
        return(
          <div key={item.id}  className='flex md:flex-row-reverse items-center gap-5'>
          <div>
            <span className=' flex justify-center items-center text-2xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-12 h-12 rounded-full'>{item.icon}</span>
          </div>
          <div className='md:text-right'>
            <h3 className='text-zinc-800 text-3xl  font-bold '> {item.title}</h3>
            <p className='text-zinc-600'>{item.para}</p>
          </div>
          </div>
        )
    })
    const Rightvalues = value.slice(0,2).map(item=>{
        return(
          <div key={item.id} className='flex items-center gap-5'>
          <div>
            <span className=' flex justify-center items-center text-2xl text-white bg-gradient-to-b from-orange-400 to-orange-500 w-12 h-12 rounded-full'>{item.icon}</span>
          </div>
          <div >
            <h3 className='text-zinc-800 text-3xl font-bold'> {item.title}</h3>
            <p className='text-zinc-600 mt-2'>{item.para}</p>
          </div>
          </div>
        )
    })
  return (
    <section>
        <div className="max-w-[1400px] mx-auto px-10 py-20">
            <Heading hilighting = 'Our' heading = 'Values' />
            <div className="flex md:flex-row flex-col gap-15 md:gap-5 mt-15">
                <div className='md:min-h-100 gap-15 flex flex-col justify-between'> {Leftvalues} </div>
                <div  className='md:flex w-1/2 hidden'>
                    <img src={basket} alt="" />
                </div >
                 <div className='md:min-h-100 gap-15 flex flex-col justify-between'>{Rightvalues}</div>
            </div>
        </div>
    </section>
  )
}

export default Values

const value  = [
    {
        id : 1, 
        title : 'Trust' ,
        para : 'It is a long established fact that a reader will be distrated by the readable ' , 
        icon : <FaHeart />
    },
     {
        id : 2, 
        title : 'Always Fresh ' ,
        para : 'It is a long established fact that a reader will be distrated by the readable ' , 
        icon : <FaShieldAlt/>
    },
    {
        id : 3, 
        title : 'Food Safety ' ,
        para : 'It is a long established fact that a reader will be distrated by the readable ' , 
        icon : <FaLeaf/>
    },
    {
        id : 4, 
        title : '100% Organic ' ,
        para : 'It is a long established fact that a reader will be distrated by the readable ' , 
        icon : <FaSeedling/>
    },
]