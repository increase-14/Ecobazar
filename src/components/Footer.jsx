import React from 'react'
import logo from "../assets/Logo2.svg"
import pay from "../assets/pay.svg"


const Footer = () => {
  return (
    <div className='bg-[#1A1A1A] p-[40px]'>
    <div className='flex justify-evenly'>
    <div>
        <img src={logo} alt="" />
        <p className='text-[#808080] text-[14px] w-[300px] pt-[10px] pb-[10px]'>Morbi cursus porttitor enim lobortis molestie. Duis gravida turpis dui, eget bibendum magna congue nec.</p>
        <h1 className='text-white text-[14px]'>(219) 555-0114</h1>
    </div>
    <div>
        <h1 className='text-white text-[16px] pb-[10px]'>My Account</h1>
        <h1 className='text-[#999999] text-[16px] pb-[10px]'>My Account</h1>
        <h1 className='text-[#999999] text-[16px] pb-[10px]'>Order History</h1>
        <h1 className='text-white text-[16px] pb-[10px]'>Shoping Cart</h1>
        <h1 className='text-[#999999] text-[16px] pb-[10px]'>Wishlist</h1>
    </div>
    <div>
        <h1 className='text-white text-[16px] pb-[10px]'>Helps</h1>
        <h1 className='text-[#999999] text-[16px] pb-[10px]'>Contact</h1>
        <h1 className='text-[#999999] text-[16px] pb-[10px]'>Faqs</h1>
        <h1 className='text-[#999999] text-[16px] pb-[10px]'>Terms & Condition</h1>
        <h1 className='text-[#999999] text-[16px] pb-[10px]'>Privacy Policy</h1>
    </div>
    <div>
        <h1 className='text-white text-[16px] pb-[10px]'>Proxy</h1>
        <h1 className='text-[#999999] text-[16px] pb-[10px]'>About</h1>
        <h1 className='text-[#999999] text-[16px] pb-[10px]'>Shop</h1>
        <h1 className='text-[#999999] text-[16px] pb-[10px]'>Product</h1>
        <h1 className='text-[#999999] text-[16px] pb-[10px]'>Track Order</h1>
    </div>
    <div>
        <h1 className='text-white text-[16px] pb-[10px]'>Categories</h1>
        <h1 className='text-[#999999] text-[16px] pb-[10px]'>Fruit & Vegetables</h1>
        <h1 className='text-[#999999] text-[16px] pb-[10px]'>Meat & Fish</h1>
        <h1 className='text-[#999999] text-[16px] pb-[10px]'>Bread & Bakery</h1>
        <h1 className='text-[#999999] text-[16px] pb-[10px]'>Beauty & Health</h1>
    </div>
    </div>
    <div className='flex justify-evenly pt-[80px]'>
     <h1 className='text-[#808080] text-[14px]'>Ecobazar eCommerce © 2021. All Rights Reserved</h1>
     <img src={pay} alt="" />
    </div>
    </div>
  )
}

export default Footer