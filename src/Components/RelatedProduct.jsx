import React, { useContext, useEffect, useState } from 'react'
import { productContext } from '../Context/ShopContext'
import Tittle from './Tittle';
import ProductCard from './ProductCard';

const RelatedProduct = ({category,subcategory}) => {

    const {products} = useContext(productContext);
    const [relatedProductData,setRelatedProductData] = useState([]);

    useEffect(()=>{
        if(products.length>0){
            let productsCopy=products.slice();
            productsCopy=productsCopy.filter(item=>category===item.category);
            productsCopy=productsCopy.filter(item=>subcategory===item.subCategory);
            setRelatedProductData(productsCopy.slice(0,5));
        }
    },[products]);

  return (
    <div className='my-24'>
      <div className='text-center text-3xl py-2'>
          <Tittle text1={"Related"} text2={"Products"} />
      </div>
      <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 gap-y-6'>
        {
            relatedProductData.map((item,index)=>{
                return(
                    <ProductCard item={item} key={index} />
                )
            })
        }
      </div>
    </div>
  )
}

export default RelatedProduct
