// import React from 'react'

import { FaWhatsapp } from "react-icons/fa"
import { FiInstagram } from "react-icons/fi"
import { MdOutlineMail } from "react-icons/md"

const Card = () => {
  return (

    <div className="w-full bg-[#101F3C] min-h-130   pb-20 lg:p-0 flex flex-col justify-center items-center">
        <div className="w-[90%] h-[90%] flex flex-col gap-9">
            <div className="text-sm lg:text-2xl font-medium text-white text-center">Other Ways to Connect</div>
            <div className="w-full flex flex-wrap gap-6 justify-center items-center">
                <div className="w-84 lg:h-70 h-60 lg:pl-10 pl-6 bg-white flex flex-col lg:gap-10 gap-6 justify-center items-start rounded-2xl">
                    <div className="md:text-4xl text-[#C62835] text-2xl font-bold"><MdOutlineMail /></div>
                    <div>
                        <div className="text-xl lg:text-2xl font-semibold  text-[#101F3C]">Email Us</div>
                        <div className="text-[#101F3C] text-sm lg:text-base  font-normal">Have questions about our products or orders? Send us an email.</div>
                    </div>
                    <div className="text-sm lg:text-base font-medium text-[#C62835]">Send an email &rarr;</div>
                </div>
                <div className="w-84 lg:h-70 h-60 lg:pl-10 pl-6 bg-white flex flex-col lg:gap-10 gap-6 justify-center items-start rounded-2xl">
                    <div className="md:text-4xl text-[#C62835] text-2xl font-bold"><FaWhatsapp /></div>
                    <div>
                        <div className="text-xl lg:text-2xl font-semibold  text-[#101F3C]">WhatsApp</div>
                        <div className="text-[#101F3C] text-sm lg:text-base  font-normal">Need quick assistance? Chat directly with our team.</div>
                    </div>
                    <div className="text-sm lg:text-base font-medium text-[#C62835]"> Chat with us &rarr;</div>
                </div>
                  <div className="w-84 lg:h-70 h-60 lg:pl-10 pl-6 bg-white flex flex-col lg:gap-10 gap-6 justify-center items-start rounded-2xl">
                    <div className="md:text-4xl text-[#C62835] text-2xl font-bold"><FiInstagram /></div>
                    <div>
                        <div className="text-xl lg:text-2xl font-semibold  text-[#101F3C]">Instagram</div>
                        <div className="text-[#101F3C] text-sm lg:text-base  font-normal">Discover new drops, collections and updates.</div>
                    </div>
                    <div className="text-sm lg:text-base font-medium text-[#C62835]"> Follow us &rarr;</div>
                </div>
            </div>
        </div>
    </div>
    

  )
}

export default Card