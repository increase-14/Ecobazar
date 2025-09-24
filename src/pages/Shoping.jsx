import React, { useState } from "react";
import Nav from "../components/Nav";
import Footer from "../components/Footer";
import { useLocation, Link } from "react-router-dom";
import logotips from "../assets/logotips.svg";


const Shoping = () => {
  const location = useLocation();
  const product = location.state?.product;

  const [cart, setCart] = useState(product ? [{ ...product, quantity: 1 }] : []);

  const updateQuantity = (id, newQty) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(newQty, 1) } : item
      )
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 0 ? 0 : 0;
  const total = subtotal + shipping;

  return (
    <div>
      <Nav />

      <div className="p-8 max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">My Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 rounded-2xl shadow-md">
            <h2 className="text-xl text-gray-700">Your cart is empty</h2>
            <Link
              to="/"
              className="mt-6 inline-block bg-green-600 hover:bg-green-700 transition text-white px-6 py-3 rounded-xl font-semibold shadow"
            >
              Return to shop
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1 bg-white shadow-xl rounded-2xl p-6">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center border-b last:border-0 py-6"
                >
                  <div className="flex items-center gap-5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-[150px] h-[150px] object-contain rounded-lg "
                    />
                    <div>
                      <h2 className="font-semibold text-lg">{item.name}</h2>
                      <p className="text-gray-500">${item.price.toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="flex items-center bg-gray-100 rounded-lg shadow-inner">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-3 py-2 text-lg font-bold text-gray-600 hover:text-black"
                    >
                      −
                    </button>
                    <input
                      type="text"
                      value={item.quantity}
                      readOnly
                      className="w-[50px] text-center bg-transparent"
                    />
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-3 py-2 text-lg font-bold text-gray-600 hover:text-black"
                    >
                      +
                    </button>
                  </div>

                  <p className="w-[100px] text-right font-semibold text-gray-800">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-500 hover:text-red-700 text-xl font-bold ml-4"
                  >
                    ✕
                  </button>
                </div>
              ))}

              <div className="flex justify-between mt-6">
                <Link
                  to="/"
                  className="px-6 py-3 bg-gray-100 hover:bg-gray-200 transition rounded-xl shadow text-gray-700 font-semibold"
                >
                  ← Continue Shopping
                </Link>
                <button className="px-6 py-3 bg-green-600 hover:bg-green-700 transition text-white rounded-xl shadow font-semibold">
                  Update Cart
                </button>
              </div>
            </div>

            <div className="w-full lg:w-[350px] bg-white shadow-xl rounded-2xl p-6 h-fit">
              <h2 className="text-2xl font-semibold mb-4">Order Summary</h2>
              <div className="flex justify-between border-b py-3 text-gray-600">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-b py-3 text-gray-600">
                <span>Shipping</span>
                <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between py-3 text-lg font-bold text-gray-800">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button className="w-full mt-5 bg-green-600 hover:bg-green-700 transition text-white py-3 rounded-xl font-semibold shadow">
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}

        {cart.length > 0 && (
          <div className="mt-10 bg-white shadow-xl rounded-2xl p-6 flex gap-4">
            <input
              type="text"
              placeholder="Enter Code"
              className="flex-1  px-4 py-3 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button className="px-6 py-3 bg-black hover:bg-gray-800 transition text-white rounded-xl shadow font-semibold">
              Apply
            </button>
          </div>
        )}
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

export default Shoping;
