import React, { createContext, useState } from 'react'
import {products} from '../assets/assets'
import { toast } from 'react-toastify';
import {useNavigate} from 'react-router-dom';

export const productContext=createContext();

const ShopContext = (props) => {
     
    const currency = '$';
    const deliveryFee=10;
    const [search,setSearch] = useState("");
    const [showsearch,setShowsearch] = useState(false);
    const [cartItems,setCartItems] = useState({});
    const navigate = useNavigate();

    const addToCart = async (itemId,size) =>{

      if(!size){
        toast.error("select product size");
        return;
      }

      let cartData=structuredClone(cartItems);
      if(cartData[itemId]){
        if(cartData[itemId][size]){
          cartData[itemId][size]+=1;
        }
        else{
          cartData[itemId][size]=1;
        }
      }
      else{
        cartData[itemId]={};
        cartData[itemId][size]=1;
      }
      setCartItems(cartData);
    }


    const updateQuantity = async (itemId,size,quantity) =>{
      const cartData=structuredClone(cartItems);
      cartData[itemId][size]=quantity;
      setCartItems(cartData);
    }

    const getCartCount = () =>{
      let cartCount=0;
      for(let items in cartItems){
        for(let item in cartItems[items]){
          try{
            if(cartItems[items][item]>0){
              cartCount+=cartItems[items][item];
            }
          }
          catch(error){

          }
        }
      }
      return cartCount;
    }

    const getCartAmount = () =>{
      let totalSum=0;
      for(let items in cartItems){
        let itemInfo=products.find((product)=>product._id===items);
        for(let item in cartItems[items]){
          if(cartItems[items][item]>0){
            totalSum+=itemInfo.price*cartItems[items][item];
          }
        }
      }
      console.log(totalSum);
      return totalSum;
    }

    const value = {
      products,currency,deliveryFee,search,setSearch,showsearch,setShowsearch,cartItems,setCartItems,addToCart,getCartCount,updateQuantity,getCartAmount,navigate,
    }

    return(
       <productContext.Provider value={value}>{props.children}</productContext.Provider>
    )
}

export default ShopContext
