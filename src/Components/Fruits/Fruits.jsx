import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgFruits from '../../assets/images/fruits-banner.jpg'
function Fruits() {
  return (
    <section>
    <CategoryPage title="Fruits & Veggies"  bgImage ={BgFruits} category={['Fruits']} />
    </section>
  )
}

export default Fruits