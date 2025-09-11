import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import {Navigation} from 'swiper/modules'
import "swiper/css";
// import "./styles.css";
import Heading from '../Heading/Heading'
import { IoIosArrowForward,IoIosArrowBack } from "react-icons/io";
import Customer1 from '../../assets/images/customer1.jpg'
import Customer2 from '../../assets/images/customer2.jpg'
import Customer3 from '../../assets/images/customer3.jpg'
import Customer4 from '../../assets/images/customer4.jpg'
import Customer5 from '../../assets/images/customer5.jpg'
import { FaStar } from 'react-icons/fa';
function Testimonials() {
  return (
    <section>
        <div className='max-w-[1400px] px-10 mx-auto py-20'>
            <Heading hilighting='Customers' heading= 'Saying' />
            <div className='py-5 mt-5 flex justify-end gap-x-3'>
             <button className='custom-prev text-2xl text-zinc-800 rounded-lg flex justify-center items-center w-11 h-11 bg-zinc-100 hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-600 hover:text-white cursor-pointer' ><IoIosArrowBack /></button>
            <button  className=' custom-next text-2xl text-zinc-800 rounded-lg flex justify-center items-center w-11 h-11 bg-zinc-100 hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-600  hover:text-white cursor-pointer'><IoIosArrowForward /></button>
            </div>
            <Swiper className="mySwiper" 
            navigation={{
                nextEl : '.custom-next',
                prevEl : '.custom-prev'
            }}
            loop={true}
            breakpoints={{
                640 : {slidesPerView : 1 , spaceBetween : 20} ,
                768 : {slidesPerView : 2 , spaceBetween : 20},
                1024 : {slidesPerView : 3 , spaceBetween : 20},
            }}
            modules={[Navigation]}
            >
        {
            review.map(item =>{
                return(
                <SwiperSlide className='bg-zinc-100 rounded-xl p-8'>
                <div className='flex gap-5 items-center'>
                    <div className='w-16 h-16 rounded-full bg-red-500 outline-orange-500 outline-2 outline-offset-4 overflow-hidden'>
                        <img src={item.image} alt="" className='rounded-full w-full h-full'/>
                    </div>
                    <div>
                        <h5 className='text-xl font-bold'>{item.name}</h5>
                        <p className='text-zinc-600'>{item.profession}</p>
                        <span className='flex text-yellow-400 mt-3 text-xl gap-1'>
                            {Array.from({length:item.rating} , (_ , index) =>(
                                <FaStar/>
                            ))}
                        </span>
                    </div>
                </div>
                <div className='mt-10 min-h-[15vh]'>
                    <p className='text-zinc-600'>{item.para} </p>
                </div>
            </SwiperSlide>
                )
            })
        }
      </Swiper>
            
        </div>
    </section>
  )
}

export default Testimonials

const review = [
    {
id: 1 ,
name: 'Emily johnson',
profession : 'Food Blogger',
rating :3 ,
para : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus ipsum temporibus facere recusandae blanditiis deserunt exercitationem harum eius earum eaque!', 
image : Customer1 ,
    },
        {
id: 2 ,
name: 'David Smith',
profession : 'Food Blogger',
rating :4 ,
para : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus ipsum temporibus facere recusandae blanditiis deserunt exercitationem harum eius earum eaque!', 
image : Customer2 ,
    },    {
id: 3 ,
name: 'Alya Zahra',
profession : 'Model',
rating :3 ,
para : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus ipsum temporibus facere recusandae blanditiis deserunt exercitationem harum eius earum eaque!', 
image : Customer3 ,
    },    {
id: 4 ,
name: 'Carlos Mendes',
profession : 'Fitness Coach',
rating :5 ,
para : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus ipsum temporibus facere recusandae blanditiis deserunt exercitationem harum eius earum eaque!',
image : Customer4 , 
    },
    
{
id: 5 ,
name: 'Natcha Phongichai',
profession : 'Nutritionist ',
rating :5 ,
para : 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus ipsum temporibus facere recusandae blanditiis deserunt exercitationem harum eius earum eaque!', 
image : Customer5 ,
    },
]
