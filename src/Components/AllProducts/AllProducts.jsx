import React from 'react'
import allProducts from '../../assets/images/all-banner.jpg'
import CategoryPage from '../CategoryPage/CategoryPage'
function AllProducts() {
  return (
    <div>
      <CategoryPage title="All Products "  bgImage ={allProducts} category={['All']}/>
    </div>
  )
}


export default AllProducts