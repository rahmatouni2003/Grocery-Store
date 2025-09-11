import React from 'react'
import Button from '../Button/Button'
import FreshFruits from '../../assets/images/fresh-fruits.png'
function Discount() {
  return (
    <section className='bg-zinc-100 bg-right bg-contain bg-no-repeat mt-20' style={{backgroundImage :`url(${FreshFruits})`}}>
        <div className='md:bg-transparent bg-zinc-100 flex max-w-[1400px] mx-auto px-10 py-10 md:flex-row flex-col'>
        <span className='md:text-9xl text-6xl text-orange-500 font-bold transform md:-rotate-90 h-fit md:self-center' >20%</span>
        <div className='max-w-[700px]'>
            <h3 className='md:text-7xl text-4xl text-zinc-800 font-bold '>Frist Order Discount!</h3>
            <p className='text-zinc-600 my-6'>Enjoy an exclusive frist order discount on our grocery website shop fresh essential and save big on your frist purchase. Fast delive</p>
            <Button content='Get a Discount'/>
        </div>
        </div>
    </section>
  )
}

export default Discount