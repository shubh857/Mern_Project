import React from 'react'
import product from './../images/product.png'
import Categories from './Categories'
import Product from './Product'
import { useNavigate } from 'react-router-dom'

const Home = () => {

  const navigate =useNavigate()
  
  return (
    <>
      <div className='home1'>
        <div className='container mb-5 trans'>
          <div className='col-12 col-md-7 col-lg-5 trans homes'>
            <h4 className='home2 trans'>ALL MEN ESSENTIALS</h4>
            <h1 className='text-light home3 mb-0 trans'>EVERYTHING </h1>
            <h1 className='home4 trans'>YOU NEED.</h1>
            <p className='we text-light trans'>
              From style to tech, grooming to gear –
              we bring you everything a man needs to
              look good, stay sharp and live better.
            </p>
            <div className="buttons trans">
              <button className="shop-btn me-3" onClick={() => navigate('/product')}>SHOP NOW</button>
              <button className="explore-btn">
                EXPLORE COLLECTION
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className='d-flex justify-content-center align-items-center gap-4 mt-3'>
        <div className='line'></div>
        <div className='cate text-light'>PRODUCTS</div>
        <div className='line'></div>
      </div>
      <Product />

      <Categories />
    </>
  )
}

export default Home