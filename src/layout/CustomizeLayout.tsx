import { Outlet } from "react-router-dom"
import { Footer, Header } from "../components"

const CustomizeLayout = () => {
  return (
    <div>
        <Header/>
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default CustomizeLayout