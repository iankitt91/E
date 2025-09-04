import React, { useContext } from 'react'
import { productContext } from '../Context/ShopContext'
import Tittle from '../Components/Tittle';

const Order = () => {

  const {products,currency} = useContext(productContext);

  return (
    <div className='border-t pt-16'>
      <div className='text-2xl'>
        <Tittle text1={"My"} text2={"Orders"} />
      </div>
    </div>
  )
}

export default Order
