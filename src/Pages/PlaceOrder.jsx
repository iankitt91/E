import React, { useContext, useState } from 'react'
import Tittle from '../Components/Tittle'
import CartSum from '../Components/CartSum'
import { assets } from '../assets/assets'
import { productContext } from '../Context/ShopContext'

const PlaceOrder = () => {

  const [paymentMethod,setPaymentMethod] = useState('cod');
  const {navigate} = useContext(productContext);

  return (
    <div className='flex flex-col sm:flex-row justify-between gap-4 pt-5 sm:pt-14 min-h-[80vh] '>

      <div className='flex flex-col gap-4 w-full sm:max-w-[480px]'>
        <div className='text-xl sm:text-2xl my-3'>
          <Tittle text1={"Delivery"} text2={"Information"}/>
        </div>
        <div className='flex gap-3'>
          <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='First name' />
          <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Last name' />
        </div>
        <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="email" placeholder='Email address' />
        <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Street' />
        <div className='flex gap-3'>
          <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='City' />
          <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='State' />
        </div>
        <div className='flex gap-3'>
          <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="number" placeholder='Zipcode' />
          <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="text" placeholder='Country' />
        </div>
        <input className='border border-gray-300 rounded py-1.5 px-3.5 w-full' type="number" placeholder='Phone' />
      </div>

      <div className='mt-8'>
        <div className='mt-8 min-w-80'>
          <CartSum/>
        </div>
        <div className='mt-12'>
          <Tittle text1={"Payment"} text2={"Option"} />
          <div className='flex gap-3 flex-col lg:flex-row'>
            <div onClick={()=>setPaymentMethod('stripe')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${paymentMethod==="stripe"?"bg-green-400":""}`}></p>
              <img src={assets.stripe_logo} alt="" />
            </div>
            <div onClick={()=>setPaymentMethod('razorpay')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${paymentMethod==="razorpay"?"bg-green-400":""}`}></p>
              <img src={assets.razorpay_logo} alt="" />
            </div>
            <div onClick={()=>setPaymentMethod('cod')} className='flex items-center gap-3 border p-2 px-3 cursor-pointer'>
              <p className={`min-w-3.5 h-3.5 border rounded-full ${paymentMethod==="cod"?"bg-green-400":""}`}></p>
              <p className='text-gray-500 text-sm font-medium mx-4'>CASH ON DELIVERY</p>
            </div>
          </div>
          <div className='w-full mt-4'>
            <button onClick={()=>navigate('/order')} className='w-full text-white bg-black py-2 rounded'>Place Order</button>
          </div>
        </div>
      </div>

    </div>
  )
}

export default PlaceOrder
