import { Outlet } from "react-router-dom"
import { Footer, Header } from "../components"
import ScrollToTop from "../components/static/ScrollToTop"

const CustomizeLayout = () => {
  return (
    <div>
      <ScrollToTop/>

        <Header/>
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default CustomizeLayout