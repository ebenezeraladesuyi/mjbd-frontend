const Form = () => {
  return(
   <div className="w-full bg-[#101F3C] pt-20 pb-20 min-h-170 flex flex-col justify-center items-center">
    <div className="w-[90%] lg:w-200 outline outline-solid outline-[white] flex flex-col justify-center items-center  rounded-2xl min-h-140">
      <div className="w-[90%] min-h-[90%] flex flex-col gap-6  py-8 text-white">
        <div>
        <div className="text-xl lg:text-2xl font-semibold ">Send us a message</div>
        <div className="text-sm lg:text-base font-normal ">We're ready to help you.</div>
        </div>
        <div className=" flex flex-col gap-3">
          <div className="font-medium text-sm lg:text-base ">Full Name</div>
          <input type="text" className="w-full h-12 outline pl-2 text-white outline-solid outline-[white] rounded-sm" placeholder="Input your full name..." />
        </div>
         <div className=" flex flex-col gap-3">
          <div className="font-medium text-sm lg:text-base ">Email</div>
          <input type="email" className="w-full h-12 outline pl-2 text-white outline-solid outline-[white] rounded-sm" placeholder="Input your email..." />
        </div>
        <div className=" flex flex-col gap-3">
          <div className="font-medium text-sm lg:text-base ">Email</div>
          <textarea  className="w-full h-40 outline pl-2 pt-2 text-white outline-solid outline-[white] rounded-sm" placeholder="type your messsage here..."></textarea>
        </div>
        <div>
          <button  className="w-full h-12  border border-solid border-red-800  bg-red-700 rounded-sm font-medium text-sm lg:text-base hover:bg-red-800 transition-all duration-150 cursor-pointer">Send Message &rarr;</button>
        </div>
      </div>
    </div>
  </div>
  )
};

export default Form;
