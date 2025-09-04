import React from 'react'
import Tittle from '../Components/Tittle'
import {assets} from '../assets/assets'
import NewsLetter from '../Components/NewsLetter'

const About = () => {
  return (
    <div>
      <div className='text-2xl text-center pt-8 border-t'>
         <Tittle text1={"About"} text2={"Us"}/>
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-16'>
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum expedita assumenda reprehenderit cupiditate tempore sed nesciunt facere illum aperiam? Dolorum porro inventore eligendi quo nostrum soluta facere omnis aut est.</p>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Facilis, a. Itaque quidem earum dolores consectetur nesciunt suscipit deserunt sunt architecto!</p>
          <p className='text-gray-800 font-medium '>Our Mission</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Culpa aperiam accusantium, id molestias tempore consequuntur doloremque voluptatum distinctio eveniet vero?</p>
        </div>
      </div>

      <div className='text-2xl py-4'>
        <Tittle text1={"Why"} text2={"Choose Us"}/>
      </div>
      <div className='flex flex-col md:flex-row text-sm mb-20'>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <p>Quality Assurance:</p>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima, doloremque!</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <p>Convenience:</p>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima, doloremque!</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
          <p>Exceptional Customer service:</p>
          <p className='text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima, doloremque!</p>
        </div>
      </div>
      <NewsLetter/>
    </div>
  )
}

export default About
