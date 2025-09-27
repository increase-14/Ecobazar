import React, { useState } from "react";
import Maps from "../assets/map.svg";
import Logo from "../assets/logo.svg";
import Heart from "../assets/Heart.svg";
import Cart from "../assets/Cart.svg";
import BG from "../assets/BG.svg";
import Image1 from "../assets/Image1.svg";
import Image from "../assets/Image.svg";
import { NavLink } from "react-router-dom";

export default function Nav() {
  const [isModalOpen, setModalOpen] = useState(false);
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const [cart, setCart] = useState([
    { id: 1, name: "Green Apple", price: 14.99, rating: 4, img: Image, sale: true, oldPrice: 20.99 },
    { id: 2, name: "Fresh Indian Malta", price: 20.00, rating: 4, img: Image1 }
  ]);

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <div className="flex justify-around p-[15px]">
        <div className="flex gap-[20px]">
          <img src={Maps} alt="Map" />
          <h1 className="text-[#666666]">
            Store Location: Lincoln- 344, Illinois, Chicago, USA
          </h1>
        </div>
        <div className="flex gap-[20px]">
          <h1 className="text-[#666666]">Eng</h1>
          <h1 className="text-[#666666]">USD</h1>
          <h1 className="text-[#666666] cursor-pointer">Sign In</h1>
          <h1 className="text-[#666666] cursor-pointer">Sign Up</h1>
        </div>
      </div>

      <hr />

      <nav className="flex justify-evenly items-center py-3">
        <img src={Logo} alt="Logo" className="w-[120px]" />

        <div className="flex">
          <input
            className="w-[400px] h-[50px] border border-gray-300 rounded-l-xl px-3 outline-none"
            type="text"
            placeholder="Search"
          />
          <button className="w-[100px] h-[50px] bg-[#00B207] text-white text-[14px] rounded-r-xl">
            Search
          </button>
        </div>

        <div className="flex gap-[40px] items-center">
          <img
            src={Heart}
            alt="Heart"
            className="cursor-pointer"
            onClick={() => setModalOpen(true)}
          />

          <img
            src={Cart}
            alt="Cart"
            className="cursor-pointer"
            onClick={() => setDrawerOpen(true)}
          />
        </div>
      </nav>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-2 rounded-xl w-[750px] relative flex">
            <img src={BG} alt="BG" />
            <div>
              <h2 className="text-3xl font-bold mb-4 text-center pt-[40px]">
                Subscribe to Our Newsletter
              </h2>
              <p className="text-center pb-[20px]">
                Subscribe to our newsletter and Save your 20% money with
                discount code today.
              </p>
              <div className="flex justify-around">
                <input
                  className="text-[#808080] border rounded-xl w-[200px] pl-[10px]"
                  placeholder="Enter your email"
                  type="text"
                />
                <button className="bg-[#00B207] w-[130px] h-[40px] rounded-2xl text-white">
                  Subscribe
                </button>
              </div>
              <div className="flex gap-[20px] justify-center pt-[40px]">
                <input type="checkbox" /> <h1>Do not show this window</h1>
              </div>
            </div>
            <button
              className="absolute top-2 right-2 text-gray-600"
              onClick={() => setModalOpen(false)}
            >
              ✖
            </button>
          </div>
        </div>
      )}

      {isDrawerOpen && (
        <div className="fixed inset-0 flex justify-end z-50">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setDrawerOpen(false)}
          ></div>

          <div className="relative bg-white w-[320px] h-full shadow-xl p-6 flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-bold mb-4">
                Shopping Cart ({cart.length})
              </h2>

              <div className="flex flex-col gap-4">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between border-b pb-2"
                  >
                    <img src={item.img} alt={item.name} className="w-[60px]" />
                    <div className="flex-1 px-2">
                      <h3 className="text-[14px] font-semibold">{item.name}</h3>
                      <p className="text-[12px] text-gray-500">
                        {item.qty} ×{" "}
                        <span className="font-bold">
                          ${item.price.toFixed(2)}
                        </span>
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-gray-400 hover:text-red-500"
                    >
                      ✖
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex justify-between py-4 border-t">
                <span className="text-gray-600">{cart.length} Product</span>
                <span className="font-bold">${totalPrice.toFixed(2)}</span>
              </div>
              <button className="w-full bg-[#00B207] text-white rounded-full py-2 mb-2">
                Checkout
              </button>
              <button className="w-full bg-gray-100 text-[#00B207] rounded-full py-2">
                Go To Cart
              </button>
            </div>

            <button
              className="absolute top-4 right-4 text-gray-600"
              onClick={() => setDrawerOpen(false)}
            >
              ✖
            </button>
          </div>
        </div>
      )}

      <div className="p-[20px] bg-[#333333] flex justify-around">
        <div className="flex gap-[20px]">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-green-600 font-bold" : "text-gray-600"
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/detail"
            className={({ isActive }) =>
              isActive ? "text-green-600 font-bold" : "text-gray-600"
            }
          >
            Detail
          </NavLink>

          <div className="flex gap-[30px]">
            <h1 className="text-[#999999] text-[14px] cursor-pointer">Pages</h1>
            <h1 className="text-[#999999] text-[14px] cursor-pointer">Blog</h1>
            <h1 className="text-[#999999] text-[14px] cursor-pointer">
              About Us
            </h1>
            <h1 className="text-[#999999] text-[14px] cursor-pointer">
              Contact Us
            </h1>
          </div>
        </div>

        <div>
          <h1 className="text-white text-[14px] ">(219) 555-0114</h1>
        </div>
      </div>
    </div>
  );
}
