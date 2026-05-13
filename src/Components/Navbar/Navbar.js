import React, { useEffect, useState } from 'react'
import './Navbar.css'
import { Link } from 'react-router-dom'
import { IoSearch } from 'react-icons/io5'
import {  MdKeyboardArrowDown } from 'react-icons/md'
import { FaShoppingCart } from 'react-icons/fa'
import LoginModel from '../LoginModal/LoginModal'
import { useDispatch, useSelector } from 'react-redux'
import supabase from '../../supabase'
import { removeUser } from '../../slices/userSlice'
const Navbar = () => {
  const[isOpen,setIsOpen]=useState(false)
   
  const dispatch=useDispatch()

  const user = useSelector((state)=>state.userData.user);
  console.log(user)
  useEffect(()=>{
    if(user){
      setIsOpen(false)
    }
  },[user]);

  const signOut= async()=>{
    const{error}= await supabase.auth.signOut();
    if(!error){
      dispatch(removeUser())
    }
  }
  return (
    <>
    <div  className='navbar-container'>
     <div className='navbar'>
     <Link to={"/"}>
     <img 
    // src="https://www.freepnglogos.com/uploads/flipkart-logo-png/flipkart-online-shopping-mobile-apps-download-flipkart-22.png"
    src='https://cdn.brandfetch.io/idWdImNSUt/w/800/h/324/theme/light/logo.webp?c=1dxbfHSJFAPEGdCLU4o5B'
    alt='flipkat logo'
     className='navbar-logo'
     />
     </Link>
      <div className='navbar-search'>
        <input
        type='text'
        placeholder='Search for products,brands and more'
        className='navbar-searchbox'
        />
        <button className='searchbtn'>
         <IoSearch/>
        </button>
        </div>
        {user ?(
          <h3 onClick={signOut}>@{user?.email.slice(0,10)}</h3>
        ):(
        <button className='navbar-btn' onClick={()=> setIsOpen(true)}>Login</button>
        )}
        <div className='navabar-bcs'>
         <h3>Become a seller</h3>
        </div>
        <div className='navbar-more'>
          <h3>
            more
            <i className='moredown'>
              <MdKeyboardArrowDown/>
            </i>
          </h3>
        </div>
        <div  className='navbar-cart'>
          <div className='cart-icon'>
            <FaShoppingCart/>
          </div>
          <Link to={"/cart"} className='cart'>Cart</Link>
        </div>
      </div>
      <LoginModel isOpen={isOpen}
       setIsOpen={setIsOpen}
      />
     </div>
    </>
  )
}

export default Navbar