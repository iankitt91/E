import React, { useContext } from 'react'
import {Link} from 'react-router-dom'
import { productContext } from '../Context/ShopContext'

const ProductCard = ({item}) => {
    const {_id,name,price,image} = item;
  const {currency} = useContext(productContext);
  return (
    <Link to={`/product/${_id}`}>
        <div className='Overflow-hidden'>
            <img className='hover:scale-110 transition ease-in-out' src={image[0]} alt="" />
        </div>
        <p className='pt-3 pb-1 text-sm'>{name}</p>
        <p className='text-sm'>{currency} {price}</p>
    </Link>
  )
}

export default ProductCard
