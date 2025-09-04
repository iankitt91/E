import React, { useContext, useState } from 'react'
import {assets} from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { productContext } from '../Context/ShopContext';

const Navbar = () => {
  const [menuIcon,setMenuIcon] = useState(false);
  const {setShowsearch,getCartCount} = useContext(productContext);


  return (
    <div className='flex items-center justify-between py-5'>
      <Link to='/'><img className='w-36' src={assets.logo} alt="" /></Link>
      <ul className='hidden sm:flex gap-5 text-sm text-gray-700'>
        <NavLink to='/' className='flex flex-col items-center gap-1'>
        <p>Home</p>
        <hr className='w-2/4 border-none h-[1.5px] bg-gray-600 hidden' />
        </NavLink>

        <NavLink to='/collection' className='flex flex-col items-center gap-1'>
        <p>Collection</p>
        <hr className='w-2/4 border-none h-[1.5px] bg-gray-600 hidden' />
        </NavLink>

        <NavLink to='/about' className='flex flex-col items-center gap-1'>
        <p>About</p>
        <hr className='w-2/4 border-none h-[1.5px] bg-gray-600 hidden' />
        </NavLink>

        <NavLink to='/contact' className='flex flex-col items-center gap-1'>
        <p>Contact</p>
        <hr className='w-2/4 border-none h-[1.5px] bg-gray-600 hidden' />
        </NavLink>
        
      </ul>

      <div className='flex items-center gap-6'>
        <img onClick={()=>setShowsearch(true)} className='w-5 cursor-pointer' src={assets.search_icon} alt="" />
        <div className='group relative'>
          <Link to='/login'><img className='w-5 cursor-pointer' src={assets.profile_icon} alt="" /></Link>
          <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
            <div className='flex flex-col gap-2 w-36 px-5 py-3 bg-slate-100 text-gray-500 rounded '>
              <p className='hover:text-black cursor-pointer'>My Profile</p>
              <p className='hover:text-black cursor-pointer'>Orders</p>
              <p className='hover:text-black cursor-pointer'>Logout</p>
            </div>
          </div>
        </div>
        <Link to='/cart' className='relative'>
            <img className='w-5' src={assets.cart_icon} alt="" />
            <p className='absolute right-[-5px] bottom-[-5px] w-4 text-center text-white bg-black rounded-full aspect-square text-[8px] leading-4'>{getCartCount()}</p>
        </Link>
        <img onClick={()=>setMenuIcon(true)} className='w-5 cursor-pointer sm:hidden' src={assets.menu_icon} alt="" />
      </div>

      {/* menubar for small screen */}
      <div className={`absolute top-0 left-0 overflow-hidden bg-white transition-all cursor-pointer ${menuIcon?"w-full":"w-0"}`}>
        <div className='flex flex-col text-gray-600 p-10'>
          <div onClick={()=>setMenuIcon(false)} className='flex items-center gap-2 mb-5'>
            <img className='h-4 rotate-180' src={assets.dropdown_icon} alt="" />
            <p className='text-sm'>Back</p>
          </div>
          <div className='flex flex-col gap-2 items-center justify-center'>
          <NavLink onClick={()=>setMenuIcon(false)} className='border-b-[1px]' to='/'>Home</NavLink>
          <NavLink onClick={()=>setMenuIcon(false)} className='border-b-[1px]' to='/collection'>Collection</NavLink>
          <NavLink onClick={()=>setMenuIcon(false)} className='border-b-[1px]' to='/about'>About</NavLink>
          <NavLink onClick={()=>setMenuIcon(false)} className='border-b-[1px]' to='/contact'>Contact</NavLink>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
