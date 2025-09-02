import React from 'react'
import { assets } from '../assets/assets'

const Hero = () => {

  return (
    <div className='flex flex-col sm:flex-row border border-gray-400'>
        <div className='w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0'>
             <div className='text-[#414141]'>
                <div className='flex items-center gap-2'>
                    <p className='w-8 h-[1.5px] md:w-11 bg-[#414141]'></p>
                    <p className='text-sm md:text-base'>OUR BESTSELLERS</p>
                </div>
                <h1 className='prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed'>Latest Arrivals</h1>
                <div className='flex items-center gap-2'>
                    <p className='text-sm md:text-base'>SHOP NOW</p>
                    <p className='w-8 h-[1.5px] md:w-11 bg-[#414141]'></p>
                </div>
             </div>
        </div>
        <div className='w-full h-full sm:w-1/2 flex items:center justify-center py-10 sm:py-0'>
             <img className='object-cover position-center' src={assets.hero_img} alt="" />
        </div>
    </div>
  )
}

export default Hero
