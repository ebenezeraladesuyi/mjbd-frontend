import { Outlet } from "react-router-dom"
import { Footer, Header } from "../components"
import ScrollToTop from "../components/static/ScrollToTop"

const AvailableLayout = () => {
  return (
    <div>
      <ScrollToTop/>
        <Header/>
        <Outlet/>
        <Footer/>
    </div>
  )
}

export default AvailableLayout