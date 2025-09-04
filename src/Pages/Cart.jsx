import React, { useContext, useEffect, useState } from 'react'
import { productContext } from '../Context/ShopContext'
import Tittle from '../Components/Tittle';
import { assets } from '../assets/assets';
import CartSum from '../Components/CartSum';

const Cart = () => {

  const {products,currency,cartItems,updateQuantity,navigate} = useContext(productContext);
  const [cartData,setCartData] = useState([]);

  useEffect(()=>{

    const tempData = [];
    for(let items in cartItems){
      for(let item in cartItems[items]){
        if(cartItems[items][item]>0){
          tempData.push({
            _id:items,
            size:item,
            quantity:cartItems[items][item],
          })
        }
      }
    }
    setCartData(tempData);

  },[cartItems]);

  return (
    <div className='border-t pt-14'>
      <div className='text-2xl mb-3'>
        <Tittle text1={"Your"} text2={"Cart"} />
      </div>
      <div>
        {
          cartData.map((item,index)=>{
            const data=products.find((product)=>product._id===item._id);
            return(
              <div className='py-4 border-t border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_0.5fr] items-center gap-4'>
                <div className='flex flex-start gap-6'>
                  <img className='w-16 sm:w-20' src={data.image[0]} alt="" />
                  <div>
                    <p className='text-xm sm:text-lg font-medium'>{data.name}</p>
                    <div className='flex items-center gap-5 mt-2'>
                      <p>{currency}{data.price}</p>
                      <p className='px-2 sm:px-3 sm:py-1 border bg-slate-50 rounded'>{item.size}</p>
                    </div>
                  </div>
                </div>
                <input onChange={(e)=>e.target.value===0||e.target.value===""?null:updateQuantity(item._id,item.size,Number(e.target.value))} className='border max-w-10 sm:max-w-20 px-1 sm:px-2 py-1 rounded' type="number" min={1} defaultValue={item.quantity} />
                <img onClick={()=>updateQuantity(item._id,item.size,0)} className='w-4 sm:w-5 cursor-pointer' src={assets.bin_icon} alt="" />
              </div>
            )
          })
        }
      </div>

      <div className='flex justify-end my-20'>
        <div className='w-full sm:w-[450px]'>
          <CartSum/>
          <div>
            <button onClick={()=>navigate("/placeOrder")} className='w-full bg-black text-white py-2 mt-4 rounded'>Checkout</button>
          </div>
        </div>
      </div>

    </div>
  )
}

export default Cart
