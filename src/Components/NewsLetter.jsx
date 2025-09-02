import React from 'react'

const NewsLetter = () => {

    const handleSubmit = (event) =>{
        event.preventDefault();
    }

  return (
    <div className='text-center'>
      <p className='text-2xl font-medium text-gray-800'>Subscribe Now & get 20% off</p>
      <p className='text-gray-400 mt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo, culpa?</p>
      <form onSubmit={handleSubmit} className='w-full sm:w-1/2 flex items-center gap-3 mx-auto my-6 border px-4 py-2' action="">
        <input className='w-full sm:flex-1 outline-none p-3' type="email" placeholder='example@gmail.com' />
        <button className='bg-black text-white text-sm px-10 py-4'>Subscribe</button>
      </form>
    </div>
  )
}

export default NewsLetter
