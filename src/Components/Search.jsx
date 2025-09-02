import React, { useContext } from 'react'
import { productContext } from '../Context/ShopContext'
import { assets } from '../assets/assets';

const Search = () => {

    const {search,setSearch,showsearch,setShowsearch} = useContext(productContext);

  return showsearch ? (
    <div className='border-t border-b bg-gray-50 text-center'>
        <div className='inline-flex items-center justify-center border border-gray-400 px-5 py-2 my-5 mx-3 rounded w-3/4 sm:w-1/2'>
        <input  className='flex-1 outline-none bg-inherit text-sm' type="text" placeholder='search' onChange={(e)=>setSearch(e.target.value)} value={search} />
        <img className='w-4' src={assets.search_icon} alt="" />
        </div>
        <img onClick={()=>setShowsearch(false)} className='inline w-4 cursor-pointer' src={assets.cross_icon} alt="" />
    </div>
  ) : null
}

export default Search
