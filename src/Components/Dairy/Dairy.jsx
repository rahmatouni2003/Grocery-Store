import React from 'react'
import BgDairy from '../../assets/images/dairy-banner.jpg'
import CategoryPage from '../CategoryPage/CategoryPage'
function Dairy() {
  return (
    <div>
          <CategoryPage title="Dairy & Eggs"  bgImage ={BgDairy} category={['Dairy']} />
    </div>
  )
}

export default Dairy