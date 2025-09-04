import React, { useContext } from 'react'
import { productContext } from '../Context/ShopContext'
import Tittle from './Tittle';

const CartSum = () => {

    const {getCartAmount,currency,deliveryFee} = useContext(productContext);

  return (
    <div className='w-full'>
        <div className='text-2xl'>
            <Tittle text1={"Cart"} text2={"Total"} />
        </div>
        <div className='flex flex-col gap-2 mt-2 text-sm'>
            <div className='flex justify-between'>
                <p>Product Total</p>
                <p>{currency} {getCartAmount()}.00</p>
            </div>
            <hr />
            <div className='flex justify-between'>
                <p>Shipping Fee</p>
                <p>{currency} {getCartAmount()===0?0:deliveryFee}</p>
            </div>
            <hr />
            <div className='flex justify-between'>
                <p>Total</p>
                <p>{currency} {getCartAmount()===0?0:getCartAmount()+deliveryFee}.00</p>
            </div>
        </div>
    </div>
  )
}

export default CartSum
