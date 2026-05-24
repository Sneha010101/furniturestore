
import Header from "./Header";
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Footer from "./Footer";

function App() {

  return (
    <>
      <ToastContainer position="bottom-right" hideProgressBar theme="colored"></ToastContainer>
      <div className="w-full bg-[#f8f8f8] border-b border-gray-200 shadow-sm flex items-center justify-center h-10">
        <span className="text-[#444] text-base font-medium tracking-wide">Summer Sale. <span className="font-semibold">up to 40% off.</span></span>
      </div>
      <Header />
      <Outlet/>
      <Footer/>
    </>
  );
}

export default App;
