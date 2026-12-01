// import React from 'react'

import { useState } from "react"
import { CiLocationArrow1 } from "react-icons/ci"
import { FaLocationArrow } from "react-icons/fa"
import { MdOutlineCancel } from "react-icons/md"
const Chat = () => {
    const [show, setShow] =useState < boolean | null >()
    const dropdown = () =>{
        setShow(!show)
    }
  return (
        <div className="">
    <div className=" w-full bg-[#101F3C] h-100  pb-20 lg:p-0 flex flex-col justify-center items-center">
        <div className="w-[90%] h-[90%] flex justify-center items-center">
            <div className=" w-full h-56 flex flex-col justify-center items-center rounded-2xl bg-white">
                <div className=" w-[90%] h-40 items-start justify-center flex flex-col gap-3">
                    <div className="text-2xl lg:text-4xl font-medium text-[#101F3C]">Need help?</div>
                    <div className="text-base leading-relaxed sm:text-lg text-[#101F3C]">We're here to help with your orders and custom designs. </div>
                </div>
                <div className=" w-[80%] flex justify-end  h-14">
                
                    <div onClick={dropdown} className=" bg-red-700 hover:bg-red-800 cursor-pointer w-42 rounded-3xl text-white font-medium flex gap-2 justify-center items-center h-12"> <div>Chat with us</div>
                    <div><FaLocationArrow /></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    { show ?(
    <div className="w-full  h-screen fixed   flex justify-center items-center overflow-hidden    top-0  bg-[#ffffff05] ">
        <div className="w-[90%] h-[90%] flex justify-end items-end">
    <div className=" transition-all duration-700 ease-out hover:scale-104  w-full lg:w-90 h-130 rounded-2xl bg-white">
        <div className=" w-full lg:w-90 text-white h-24 rounded-t-xl bg-[#101F3C] flex justify-between items-center pl-5 pr-5">
            <div className=" font-bold text-2xl lg:text-3xl">
                LOGO
            </div>
            <div onClick={() => setShow(false)} className="cursor-pointer">
                <MdOutlineCancel className=" font-bold text-2xl lg:text-3xl"/>
            </div>
        </div>
        <div className=" flex flex-col gap-2 pt-3  w-full lg:w-90 h-83  bg-[white]">
            <div className="w-[90%] lg:w-80 ml-3 min-h-10  ">hello how can i help</div>
            <div className="w-full flex flex-col items-end">
                <div className="mr-3">need help</div>
            <div className="w-[90%] lg:w-80 mr-3 min-h-10 border border-solid border-gray-500 rounded-sm"></div>
            </div>
        </div>
        <div className="w-full lg:w-90 h-23 rounded-b-xl flex flex-col gap-2 justify-center items-center  ">
            <hr className="w-full"/>
            <div className="w-full lg:w-90 h-23 rounded-b-xl flex gap-2 justify-center items-center ">
            <input type="text" className=" w-[70%] outline text-white font-medium outline-solid outline-white pl-2 lg:w-70 h-14  bg-gray-500 rounded-xl" name="" id="" />
            <div className="bg-red-600 hover:bg-red-800 w-10 h-9  rounded-xl flex justify-center items-center"><CiLocationArrow1 className=" font-bold text-2xl lg:text-3xl text-white  cursor-pointer "/></div>
            </div>
        </div>
        
    </div>
    </div>
    </div>):
    null
    }
    </div>
    
  )
}

export default Chat