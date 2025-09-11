import React from 'react'
import Heading from '../Heading/Heading'
import FruitCat from '../../assets/images/fruits-and-veggies.png'
import DairyCat from '../../assets/images/dairy-and-eggs.png'
import seaFoodCat from '../../assets/images/meat-and-seafood.png'
import { Link } from 'react-router-dom'
function Category() {
    const renderCards = category.map(card =>{
        return (
      <div className='flex-1 basis-[300px] '> 
        <div className='w-full min-h-[30vh] relative -mb-10 ' key={card.id}>
            <img src={card.image} alt="" className='absolute bottom-0' />
        </div>
        <div className=' bg-zinc-100 pt-17 p-8 rounded-xl'>
            <h3 className='text-zinc-800 text-3xl font-bold'>{card.title}</h3>
             <h3 className='text-zinc-600 mt-3 mb-9'>{card.description}</h3>
            <Link to={card.path} className="bg-gradient-to-b from-orange-400 to-orange-500 text-white px-8 py-3 rounded-lg md:text-lg text-md hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer">See All</Link>
        </div>
      </div>

        )
    })
  return (
    <section>
         <div className=' max-w-[1400px] mx-auto py-20px '>
        <Heading hilighting='Shop' heading='by Category'/>
        <div className='flex flex-wrap gap-10 md:mt-15  '>
            {renderCards}
        </div>
        </div>
    </section>
  )
}

export default Category

const category =[
    {
    id : 1 ,
    title : "Fruits & Vigges", 
    description : 'Fresh , organic produce sourced daily from local farms . Explore a wide range of seasonal fruit crisp vegetables.', 
    image : FruitCat,
    path : '/fruits'
},
 {
    id : 2 ,
    title : "Dairy & Eggs", 
    description : 'Fresh , organic produce sourced daily from local farms . Explore a wide range of seasonal fruit crisp vegetables.', 
    image : DairyCat ,
    path : '/dairy'
},
   {
    id : 3 ,
    title : "Meat & SeaFood", 
    description : 'High quality , resbonsibly sourced meat and seafood . Choose from fresh cuts , marinated options , and more ', 
    image : seaFoodCat ,
    path : '/meet'
},
]