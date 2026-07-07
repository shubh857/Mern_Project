import React from 'react'
import men from './../images/menstands.jpg'

const About = () => {
  return (
    <>
      <div className='about1'>
        <div className="container about-content text-light">
          <span><h1 className='about2'>ABOUT</h1><h1 className='about3'>MENSIQ</h1></span>
          <p className='about4'>
            MENSIQ was created with a simple idea to bring everything <br />a modern man needs into one premium destination.<br /><br />We carefully curate the best products from trusted brands to <br /> help you look good, feel confident an dlive better every day.
          </p>
          <div className='wrapbutton'>
            <button className='btn about5 px-5 py-3 mt-5'>Explore More</button>
          </div>
        </div>
      </div>




      <div className='container-fluid '>
        <div className='row second'>
          <div className='col-lg-6 p-0'>
            <img className='menstand' src={men} width='100%' alt=''></img>
          </div>
          <div className='col-lg-6 me2 text-light'>
            <span><h1 className='about6'>Crafted for the</h1><h1 className='about7'>Modern Gentleman</h1></span>
            <p className='about8'>
              In today's fast-paced world, men need more than just products they need solutions that fit their lifstyle essentials that into combine quality, functionality and timeless style.<br /><br />That's why we bring together premium fashion, grooming, technology, and lifestyle essentials that into combine quality, functionality and timeless style.<br /><br />
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

export default About