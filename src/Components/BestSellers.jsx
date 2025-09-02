import React, { useContext, useEffect, useState } from 'react'
import Tittle from './Tittle';
import { productContext } from '../Context/ShopContext';
import ProductCard from './ProductCard';

const BestSellers = () => {
    const {products} = useContext(productContext);
    const [bestSellers,setBestSellers] = useState([]);
    useEffect(()=>{
        const bestProducts=products.filter((item)=>item.bestseller===true)
        setBestSellers(bestProducts.slice(0,5));
    },[]);
  return (
    <div className='my-10'>
        <div className='text-center py-8 text-3xl'>
            <Tittle text1={"Best"} text2={"Sellers"} />
            <p className='w-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero magnam voluptatem debitis voluptates vel adipisci voluptatibus veritatis fugit placeat sit.</p>
        </div>

        {/* renderig products */}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
            {bestSellers.map((item,index)=>{
                return(
                    <ProductCard key={index} item={item}/>
                )
            })}
        </div>
    </div>
  )
}

export default BestSellers
