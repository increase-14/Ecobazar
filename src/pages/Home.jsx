import React from "react";
import Nav from "../components/Nav";
import Banner from "../assets/Bannar.svg";
import icon1 from "../assets/icon1.svg";
import icon2 from "../assets/icon2.svg";
import icon3 from "../assets/icon3.svg";
import icon4 from "../assets/icon4.svg";
import Food from "../assets/food.svg";
import Food2 from "../assets/food2.svg";
import Food3 from "../assets/food3.svg";
import Food4 from "../assets/food4.svg";
import Food5 from "../assets/food5.svg";
import Food6 from "../assets/food6.svg";
import Food7 from "../assets/food7.svg";
import Food8 from "../assets/food8.svg";
import Food9 from "../assets/food9.svg";
import Food10 from "../assets/food10.svg";
import Food11 from "../assets/food11.svg";
import Food12 from "../assets/food12.svg";
import data from "../Food";
import photos from "../assets/photos.svg"
import data2 from "../Food2";


export default function Home() {
  return (
    <div>
      <Nav />
      <div className="flex justify-around mt-[50px]">
        <img src={Banner} alt="" />
      </div>
      <div className="flex justify-center p-[20px]">
        <div
          style={{ boxShadow: "0px 8px 40px 0px rgba(0, 38, 3, 0.08)" }}
          className="flex justify-around w-[1300px] h-[130px]"
        >
          <div className="flex justify-around items-center gap-[10px]">
            <img src={icon1} alt="" />
            <div>
              <h1 className="text-[#1A1A1A] text-[16px]">Free Shipping</h1>
              <h1 className="text-[#999999] text-[14px]">
                Free shipping on all your order
              </h1>
            </div>
          </div>
          <div className="flex justify-around items-center gap-[10px]">
            <img src={icon2} alt="" />
            <div>
              <h1 className="text-[#1A1A1A] text-[16px]">Free Shipping</h1>
              <h1 className="text-[#999999] text-[14px]">
                Free shipping on all your order
              </h1>
            </div>
          </div>
          <div className="flex justify-around items-center gap-[10px]">
            <img src={icon3} alt="" />
            <div>
              <h1 className="text-[#1A1A1A] text-[16px]">Free Shipping</h1>
              <h1 className="text-[#999999] text-[14px]">
                Free shipping on all your order
              </h1>
            </div>
          </div>
          <div className="flex justify-around items-center gap-[10px]">
            <img src={icon4} alt="" />
            <div>
              <h1 className="text-[#1A1A1A] text-[16px]">Free Shipping</h1>
              <h1 className="text-[#999999] text-[14px]">
                Free shipping on all your order
              </h1>
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-around p-[20px]">
        <h1 className="text-[#1A1A1A] text-[32px]">Popular Categories</h1>
        <h1 className="text-[#20B526] text-[16px]">View All</h1>
      </div>
      <div className="flex justify-center gap-[20px] flex-wrap p-[20px]">
        <div className="w-[200px] h-[160px] border border-[#E5E5E5] p-[15px] rounded-xl">
          <div className="flex justify-center">
            <img src={Food} alt="" />
          </div>
          <h1 className="text-[#1A1A1A] text-[18px] text-center">
            Fresh Fruit
          </h1>
        </div>
        <div className="w-[200px] h-[160px] border  border-[#2C742F] p-[15px] rounded-xl">
          <div className="flex justify-center">
            <img src={Food3} alt="" />
          </div>
          <h1 className="text-[#2C742F] text-[18px] text-center">
            Fresh Vegetables
          </h1>
        </div>
        <div className="w-[200px] h-[160px] border border-[#E5E5E5] p-[15px] rounded-xl">
          <div className="flex justify-center">
            <img src={Food4} alt="" />
          </div>
          <h1 className="text-[#1A1A1A] text-[18px] text-center">
            Meat & Fish
          </h1>
        </div>
        <div className="w-[200px] h-[160px] border border-[#E5E5E5] p-[15px] rounded-xl">
          <div className="flex justify-center">
            <img src={Food5} alt="" />
          </div>
          <h1 className="text-[#1A1A1A] text-[18px] text-center">Snacks</h1>
        </div>
        <div className="w-[200px] h-[160px] border border-[#E5E5E5] p-[15px] rounded-xl">
          <div className="flex justify-center">
            <img src={Food6} alt="" />
          </div>
          <h1 className="text-[#1A1A1A] text-[18px] text-center">Beverages</h1>
        </div>
        <div className="w-[200px] h-[160px] border border-[#E5E5E5] p-[15px] rounded-xl">
          <div className="flex justify-center">
            <img src={Food7} alt="" />
          </div>
          <h1 className="text-[#1A1A1A] text-[18px] text-center">
            Beauty & Health
          </h1>
        </div>
      </div>
      <div className="flex justify-center gap-[20px] flex-wrap p-[20px]">
        <div className="w-[200px] h-[160px] border border-[#E5E5E5] p-[15px] rounded-xl">
          <div className="flex justify-center">
            <img src={Food2} alt="" />
          </div>
          <h1 className="text-[#1A1A1A] text-[18px] text-center">
            Bread & Bakery
          </h1>
        </div>
        <div className="w-[200px] h-[160px] border  border-[#E5E5E5] p-[15px] rounded-xl">
          <div className="flex justify-center">
            <img src={Food8} alt="" />
          </div>
          <h1 className="text-[#1A1A1A] text-[18px] text-center">
            Baking Needs
          </h1>
        </div>
        <div className="w-[200px] h-[160px] border border-[#E5E5E5] p-[15px] rounded-xl">
          <div className="flex justify-center">
            <img src={Food9} alt="" />
          </div>
          <h1 className="text-[#1A1A1A] text-[18px] text-center">Cooking</h1>
        </div>
        <div className="w-[200px] h-[160px] border border-[#E5E5E5] p-[15px] rounded-xl">
          <div className="flex justify-center">
            <img src={Food10} alt="" />
          </div>
          <h1 className="text-[#1A1A1A] text-[18px] text-center">
            Diabetic Food
          </h1>
        </div>
        <div className="w-[200px] h-[160px] border border-[#E5E5E5] p-[15px] rounded-xl">
          <div className="flex justify-center">
            <img src={Food11} alt="" />
          </div>
          <h1 className="text-[#1A1A1A] text-[18px] text-center">
            Dish Detergents
          </h1>
        </div>
        <div className="w-[200px] h-[160px] border border-[#E5E5E5] p-[15px] rounded-xl">
          <div className="flex justify-center">
            <img src={Food12} alt="" />
          </div>
          <h1 className="text-[#1A1A1A] text-[18px] text-center">Oil</h1>
        </div>
      </div>

      <div className="flex justify-around p-[20px]">
        <h1 className="text-[#1A1A1A] text-[32px]">Popular Categories</h1>
        <h1 className="text-[#20B526] text-[16px]">View All</h1>
      </div>

      <div className="flex justify-center flex-wrap gap-6 pl-[150px] pr-[150px] p-[20px]">
  {data.map((item) => (
    <div
      key={item.id}
      className="relative border border-[#E5E5E5] rounded-xl p-4 bg-white shadow-sm hover:shadow-lg transition-all duration-300 w-[220px]"
    >
      {item.sale && (
        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-medium px-2 py-1 rounded">
          Sale 50%
        </span>
      )}

      <div className="flex justify-center mb-3">
        <img  className="w-[400px]"
          src={item.image}
          alt={item.name}
         
        />
      </div>

      <h2 className="text-[#1A1A1A] text-[16px] font-medium mb-2">
        {item.name}
      </h2>

      <div className="flex items-center gap-2 mb-2">
        <span className="text-[#2C742F] text-[16px] font-semibold">
          ${item.price}
        </span>
        {item.oldPrice && (
          <span className="text-gray-400 text-[14px] line-through">
            ${item.oldPrice}
          </span>
        )}
      </div>

      <div className="flex justify-between items-center">
        <div className="text-yellow-500 text-sm">
          {"★".repeat(item.rating)}
          {"☆".repeat(5 - item.rating)}
        </div>
        <button className="w-8 h-8 flex items-center justify-center rounded-full border border-[#E5E5E5] hover:bg-green-100 transition">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.293 2.293a1 1 0 00.707 1.707H17m0 0a2 2 0 11-4 0m4 0a2 2 0 104 0"
            />
          </svg>
        </button>
      </div>
    </div>
  ))}
</div>
<div className="flex justify-center p-[50px]">
  <img src={photos} alt="" />
</div>
<div className="flex justify-center flex-wrap gap-6 pl-[150px] pr-[150px] p-[20px]">
  {data2.map((item) => (
    <div
      key={item.id}
      className={`relative border border-[#E5E5E5] rounded-xl p-4 bg-white shadow-sm hover:shadow-lg transition-all duration-300
        ${item.id === 1 ? "w-[600px] h-[400px] flex flex-col" : "w-[220px]"}`}
    >
      {item.sale && (
        <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-medium px-2 py-1 rounded">
          Sale 50%
        </span>
      )}

      <div className={`flex justify-center mb-3 ${item.id === 1 ? "h-[250px]" : ""}`}>
        <img
          className={`${item.id === 1 ? "w-[400px] h-[250px] object-contain" : "w-[150px] h-[150px] object-contain"}`}
          src={item.image}
          alt={item.name}
        />
      </div>

      <h2 className={`text-[#1A1A1A] ${item.id === 1 ? "text-[20px] font-bold mb-3" : "text-[16px] font-medium mb-2"}`}>
        {item.name}
      </h2>

      <div className="flex items-center gap-2 mb-2">
        <span className="text-[#2C742F] text-[16px] font-semibold">
          ${item.price}
        </span>
        {item.oldPrice && (
          <span className="text-gray-400 text-[14px] line-through">
            ${item.oldPrice}
          </span>
        )}
      </div>

      <div className="flex justify-between items-center">
        <div className="text-yellow-500 text-sm">
          {"★".repeat(item.rating)}
          {"☆".repeat(5 - item.rating)}
        </div>
        <button className="w-8 h-8 flex items-center justify-center rounded-full border border-[#E5E5E5] hover:bg-green-100 transition">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5 text-gray-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.293 2.293a1 1 0 00.707 1.707H17m0 0a2 2 0 11-4 0m4 0a2 2 0 104 0"
            />
          </svg>
        </button>
      </div>
    </div>
  ))}
</div>

    </div>
  );
}
