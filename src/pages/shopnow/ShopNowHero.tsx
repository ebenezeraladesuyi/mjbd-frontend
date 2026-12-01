
import { GiShoppingBag } from "react-icons/gi"
import { ImPencil } from "react-icons/im"

const ShopNowHero = () => {
  return (
    <div className="w-full h-screen bg-[url('/imgS/shop.png')] bg-cover bg-center flex justify-center items-center">
        <div className="w-[90%] md:h-[70%] h-[90%] flex flex-col md:gap-35 gap-40">
          <div className="md:ml-40 ">
              <h1 className="md:text-[80px] text-[50px] font-extrabold text-white">
                Shop Now
            </h1>
            <h1 className="text-[17px] md:text-[20px] text-white">
                Choose from our designs or create your own
            </h1>
          </div>
          <div className="md:flex flex-col flex md:flex-row md:items-center md:gap-15 gap-10">
            <div className="">
                 <h1 className="text-[20px] md:text-[25px] text-white font-bold flex items-center gap-3">  <span className="text-[#F8081B] text-[30px]"> <GiShoppingBag /></span> Shop Ready-Made Designs </h1>
                 <h1 className="text-[15px] md:text-[15px] text-white ml-11"> Pick from our available designs.</h1>
            </div>
             <div className="">
                 <h1 className="text-[20px] md:text-[25px] text-white font-bold flex items-center gap-3">  <span className="text-[#F8081B] text-[25px]">  <ImPencil /></span> Create Your Own Design </h1>
                 <h1 className="text-[15px] md:text-[15px] text-white ml-11"> Personalize your cloth with your own <br/>Christian message.</h1>
            </div>
          </div>

        </div>
    </div>
  )
}

export default ShopNowHero