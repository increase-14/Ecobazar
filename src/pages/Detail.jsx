import React, { useRef, useState } from "react";
import Nav from "../components/Nav";
import { useNavigate } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

import "../assets/stle.css";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import cap5 from "../assets/cap5.svg";
import cap2 from "../assets/cap2.svg";
import cap3 from "../assets/cap3.svg";
import cap1 from "../assets/cap.svg";
import Video from "../assets/Video.svg";
import data from "../Food";
import logotips from "../assets/logotips.svg";
import Footer from "../components/Footer";
import { useParams, Link } from "react-router-dom";


const Detail = () => {
  const [count, setCount] = useState(5);
  const navigate = useNavigate();
  const progressCircle = useRef(null);
  const progressContent = useRef(null);

  const onAutoplayTimeLeft = (s, time, progress) => {
    progressCircle.current.style.setProperty("--progress", 1 - progress);
    progressContent.current.textContent = `${Math.ceil(time / 1000)}s`;
  };

  return (
    <div>
      <Nav />
      <div className="flex justify-around items-center gap-[30px] p-10">
        <div className="w-1/2">
          <Swiper
            spaceBetween={30}
            centeredSlides={true}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            pagination={{
              clickable: true,
            }}
            navigation={true}
            modules={[Autoplay, Pagination, Navigation]}
            onAutoplayTimeLeft={onAutoplayTimeLeft}
            className="mySwiper"
          >
            <SwiperSlide>
              <img src={cap5} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={cap3} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={cap2} alt="" />
            </SwiperSlide>
            <SwiperSlide>
              <img src={cap1} alt="" />
            </SwiperSlide>
            <div className="autoplay-progress" slot="container-end">
              <svg viewBox="0 0 48 48" ref={progressCircle}>
                <circle cx="24" cy="24" r="20"></circle>
              </svg>
              <span ref={progressContent}></span>
            </div>
          </Swiper>
        </div>
        <div>
          <h1 className="text-[36px]">Chinese Cabbage</h1>
          <p className="text-[#808080] text-[14px] w-[500px] pt-[20px] pb-[20px]">
            Class aptent taciti sociosqu ad litora torquent per conubia nostra,
            per inceptos himenaeos. Nulla nibh diam, blandit vel consequat nec,
            ultrices et ipsum. Nulla varius magna a consequat pulvinar.{" "}
          </p>
          <div className="flex gap-[50px]">
            <div className="flex items-center w-[180px] border border-gray-300 rounded-xl overflow-hidden shadow-sm">
              <button
                className="w-[50px] h-[45px] flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-xl font-bold transition"
                onClick={() => setCount(count > 0 ? count - 1 : 0)}
              >
                −
              </button>

              <input
                type="text"
                value={count}
                onChange={(e) => setCount(Number(e.target.value) || 0)}
                className="w-[80px] h-[45px] text-center text-lg font-medium border-x border-gray-300 outline-none"
              />

              <button
                className="w-[50px] h-[45px] flex items-center justify-center bg-gray-100 hover:bg-gray-200 text-xl font-bold transition"
                onClick={() => setCount(count + 1)}
              >
                +
              </button>
            </div>

            <button className="bg-[#00B207] text-[16px] w-[440px] h-[50px] text-white rounded-xl">
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-evenly mt-[200px]">
        <div>
          <p className="w-[500px] text-[#808080]">
            Sed commodo aliquam dui ac porta. Fusce ipsum felis, imperdiet at
            posuere ac, viverra at mauris. Maecenas tincidunt ligula a sem
            vestibulum pharetra. Maecenas auctor tortor lacus, nec laoreet nisi
            porttitor vel. Etiam tincidunt metus vel dui interdum sollicitudin.
            Mauris sem ante, vestibulum nec orci vitae, aliquam mollis lacus.
            Sed et condimentum arcu, id molestie tellus. Nulla facilisi. Nam
            scelerisque vitae justo a convallis. Morbi urna ipsum, placerat quis
            commodo quis, egestas elementum leo. Donec convallis mollis enim.
            Aliquam id mi quam. Phasellus nec fringilla elit. Nulla mauris
            tellus, feugiat quis pharetra sed, gravida ac dui. Sed iaculis,
            metus faucibus elementum tincidunt, turpis mi viverra velit,
            pellentesque tristique neque mi eget nulla. Proin luctus elementum
            neque et pharetra.
          </p>
          <p className="text-[#808080] w-[500px]">
            Cras et diam maximus, accumsan sapien et, sollicitudin velit. Nulla
            blandit eros non turpis lobortis iaculis at ut massa.{" "}
          </p>
        </div>
        <img src={Video} alt="" />
      </div>
      <h1 className="text-center text-[32px] text-[#1A1A1A] mt-[60px]">
        Related Products
      </h1>
      <div className="flex justify-center flex-wrap gap-6 px-4 md:px-[50px] lg:px-[150px] py-5">
        {data.map((item) => (
          <Link
          to="/shoping"
          state={{ product: item }}
            key={item.id}
            className="relative border border-[#E5E5E5] rounded-xl p-4 bg-white shadow-sm hover:shadow-lg transition-all duration-300 w-[220px]"
          >
            {item.sale && (
              <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-medium px-2 py-1 rounded">
                Sale 50%
              </span>
            )}

            <div className="flex justify-center mb-3">
              <img className="w-[400px]" src={item.image} alt={item.name} />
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
          </Link>
        ))}
      </div>
      <div className="flex justify-evenly bg-[#F7F7F7] p-[30px]">
        <div>
          <h1 className="text-[#1A1A1A] text-[24px]">
            Subcribe our Newsletter
          </h1>
          <p className="text-[#999999] text-[14px] w-[400px]">
            Pellentesque eu nibh eget mauris congue mattis mattis nec tellus.
            Phasellus imperdiet elit eu magna.
          </p>
        </div>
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
        <img src={logotips} alt="" />
      </div>
      <Footer />
    </div>
  );
};

export default Detail;
