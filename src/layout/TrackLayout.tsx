import { Outlet } from "react-router-dom"
import { Footer, Header } from "../components"

const TrackLayout  = () => {
  return (
    <div>
        <Header />
        <Outlet />
        <Footer />
      
    </div>
  )
}

export default TrackLayout
