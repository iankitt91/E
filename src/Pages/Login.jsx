import React, { useState } from 'react'

const Login = () => {

  const [loginStatus,setLoginStatus] = useState("sign up");

  const handleSubmit = async (event) =>{
    event.preventDefault();
  }

  return (
    <form onSubmit={handleSubmit} action="" className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'>
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
        <p className='prata-regular text-3xl'>{loginStatus}</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-800' />
      </div>
      {loginStatus==="sign up"?<input className='w-full px-3 py-2 border border-gray-800' type="text" placeholder='Name' required />:null}
      <input className='w-full px-3 py-2 border border-gray-800' type="email" placeholder='example@gmail.com' required />
      <input className='w-full px-3 py-2 border border-gray-800' type="password" placeholder='Password' required />
      <div className='w-full flex justify-between text-sm mt-[-8px]'>
        <p className='cursor-pointer'>Forget your password?</p>
        <p className='cursor-pointer' onClick={()=>loginStatus==="sign up"?setLoginStatus("login"):setLoginStatus("sign up")}>{loginStatus==="sign up"?"Login now":"Register now"}</p>
      </div>
      <input className='w-full px-3 py-2 border bg-black text-white' type="submit" placeholder='Name' value={loginStatus} />
    </form>
  )
}

export default Login
