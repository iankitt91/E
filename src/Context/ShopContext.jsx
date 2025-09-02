import React, { createContext, useState } from 'react'
import {products} from '../assets/assets'

export const productContext=createContext();

const ShopContext = (props) => {
     
    const currency = '$';
    const deliveryFee=10;
    const [search,setSearch] = useState("");
    const [showsearch,setShowsearch] = useState(false);
    const [cartItems,setCartItems] = useState({});

    const addToCart = async (itemId,size) =>{
      let cartData={...cartItems};
    }

    const value = {
      products,currency,deliveryFee,search,setSearch,showsearch,setShowsearch,
    }

    return(
       <productContext.Provider value={value}>{props.children}</productContext.Provider>
    )
}

export default ShopContext
