import { Outlet } from "react-router-dom"
import { Footer, Header } from "../components"

const AvailableLayout = () => {
  return (
    <div>
        <Header/>
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default AvailableLayout