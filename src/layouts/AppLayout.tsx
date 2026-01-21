import { Outlet } from "react-router-dom"
import Navbar from "../components/ui/NavBar"

const AppLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

export default AppLayout
