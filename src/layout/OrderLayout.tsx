import { Outlet } from "react-router-dom"
import { Footer, Header } from "../components"

const OrderLayout = () => {
  return (
    <div>
        <Header/>
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default OrderLayout