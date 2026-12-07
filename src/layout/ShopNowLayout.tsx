import { Outlet } from "react-router-dom"
import { Footer, Header } from "../components"

const ShopNowLayout = () => {
  return (
    <div>
        <Header/>
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default ShopNowLayout