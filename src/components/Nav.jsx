import React from "react";
import Maps from "../assets/map.svg";
import Logo from "../assets/logo.svg";
import Icon from "../assets/icon.svg";
import { NavLink } from "react-router-dom";



export default function Nav() {
  return (
    <div>
      <div className="flex justify-around p-[15px]">
        <div className="flex gap-[20px]">
          <img src={Maps} alt="" />
          <h1 className="text-[#666666]">
            Store Location: Lincoln- 344, Illinois, Chicago, USA
          </h1>
        </div>
        <div className="flex gap-[20px]">
          <h1 className="text-[#666666]">Eng</h1>
          <h1 className="text-[#666666]">USD</h1>
          <h1 className="text-[#666666]">Sign In</h1>
          <h1 className="text-[#666666]">Sign Up</h1>
        </div>
      </div>
      <hr />
      <nav className="flex justify-evenly">
        <img src={Logo} alt="" />

        <div className="flex p-[20px]">
          <input
            className="w-[400px] h-[50px] border border-gray-300 rounded-l-xl px-3 outline-none"
            type="text"
            placeholder="Search"
          />
          <button className="w-[100px] h-[50px] bg-[#00B207] text-white text-[14px] rounded-r-xl">
            Search
          </button>
        </div>
        <img src={Icon} alt="" />
      </nav>
      <div className="p-[20px] bg-[#333333] flex justify-around">
      <div className="flex gap-[20px]">
  <NavLink 
    to="/" 
    className={({ isActive }) => isActive ? "text-green-600 font-bold" : "text-gray-600"}
  >
    Home
  </NavLink>

  <NavLink 
    to="/detail" 
    className={({ isActive }) => isActive ? "text-green-600 font-bold" : "text-gray-600"}
  >
    Detail
  </NavLink>
  <div className="flex gap-[30px]">
    <h1 className="text-[#999999] text-[14px]">Pages</h1>
    <h1 className="text-[#999999] text-[14px]">Blog</h1>
    <h1 className="text-[#999999] text-[14px]">About Us</h1>
    <h1 className="text-[#999999] text-[14px]">Contact Us</h1>
  </div>
</div>

          <div>
            <h1 className="text-white text-[14px] ">(219) 555-0114</h1>
          </div>
      </div>
    </div>
  );
}
