import React, { use, useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { productContext } from '../Context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProduct from '../Components/RelatedProduct';

const Product = () => {

  const {productId} = useParams();
  const {products,currency,addToCart} = useContext(productContext);
  const [productData,setProductData] = useState(false);
  const [image,setImage] = useState(0);
  const [size,setSize] =useState("");

  const FetchProductData = () =>{
    products.map((item)=>{
      if(item._id===productId){
        setProductData(item);
        setImage(item.image[0]);
        return null;
      }
    })
  }

  useEffect(()=>{
    FetchProductData();
  },[]);
  return productData ? (
    <div className='pt-10 transition-opacity ease-in duration-500 opacity-100'>
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-scroll justify-between sm:justify-normal sm:w-[18.5%] w-full'>
            {
              productData.image.map((item,index)=>{
                return(
                  <img onClick={()=>setImage(item)} className='w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer' src={item} key={index} alt="" />
                )
              })
            }
          </div>
          <div className='w-full sm:w-[80%]'>
            <img className='w-full h-auto' src={image} alt="" />
          </div>
        </div>

        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2'>{productData.name} </h1>
          <div className='flex items-center gap-1 mt-2'>
            <img className='w-4' src={assets.star_icon} alt="" />
            <img className='w-4' src={assets.star_icon} alt="" />
            <img className='w-4' src={assets.star_icon} alt="" />
            <img className='w-4' src={assets.star_icon} alt="" />
            <img className='w-4' src={assets.star_dull_icon} alt="" />
            <p className='pl-2'>(150)</p>
          </div>
          <p className='mt-5 text-3xl font-medium'>{currency}{productData.price}</p>
          <p className='leading-tight mt-5 text-gray-500 md:w-4/5'>{productData.description}</p>
          <div className='flex flex-col gap-4 my-8'>
            <p>Select Size</p>
            <div className='flex gap-2'>
              {
                productData.sizes.map((item,index)=>{
                     return(
                      <button onClick={()=>setSize(item)} className={`bg-gray-100 rounded px-3 py-1 ${item===size?"border-[1px] border-orange-500":""}`} key={index}>{item}</button>
                     )
                })
              }
            </div>
          </div>
          <button onClick={()=>addToCart(productData._id,size)} className='bg-black text-white px-5 py-3 text-sm active:bg-gray-700'>ADD TO CART</button>
          <hr className='mt-8 sm:w-4/5' />
          <div className='leading-tight text-sm text-gray-500 mt-5 flex flex-col gap-1'>
            <p>100% original product.</p>
            <p>Cash on delivery is available on this product.</p>
            <p>easy return and exchange within 7 days.</p>
          </div>
        </div>
      </div>
      <div className='mt-20'>
        <div className='flex'>
          <p className='border px-5 py-3 text-sm'>Description</p>
          <p className='border px-5 py-3 text-sm'>Reviews (150)</p>
        </div>
        <div className='flex flex-col gap-4 border px-6 py-6 text-sm text-gray-500'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima fuga doloribus sapiente numquam quia quos repellat pariatur magnam? Molestias nobis harum enim temporibus. Laudantium nostrum velit quibusdam praesentium, accusamus harum  ! </p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim, minus obcaecati ea commodi repellat voluptatum nisi voluptates quos exercitationem adipisci?</p>
        </div>
      </div>
      <RelatedProduct category={productData.category} subcategory={productData.subCategory} />
    </div>
  ) : <div>Product not found</div>
}

export default Product
