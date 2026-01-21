import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import Drawer from "./Drawer"
import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../../app/store"
import { logoutSuccess } from "../../app/features/auth/AuthSlice"
import toast from "react-hot-toast"
import logoImage from '../../assets/images/logo.png'
import { 
  Menu, 
  X, 
  LogOut, 
  LogIn, 
  User, 
  PlusCircle 
} from "lucide-react"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { isAuthenticated, username } = useSelector((state: RootState) => state.auth)

  const logoutHandler = () => {
    dispatch(logoutSuccess())
    toast.success("Logged out successfully ✅")
    navigate('/login')
  }

  return (
    <nav className="= border-b border-gray-800 shadow-sm">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          
      
          <Link to="/" className="flex items-center space-x-2 hover:opacity-90 transition-opacity">
            <img width={150} height={150} src={logoImage} alt="logo" />
          </Link>

          <div className="hidden md:flex items-center space-x-6">
            <Link 
              to="/createProduct" 
              className="flex items-center space-x-1 text-gray-600 hover:text-blue-600 
                         px-3 py-2 rounded-lg hover:bg-blue-50 transition-all duration-200"
            >
              <PlusCircle size={18} />
              <span className="font-medium">Create Product</span>
            </Link>

            <Drawer />

            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-gray-50">
                  <User size={18} className="text-gray-500" />
                  <span className="text-gray-700 font-medium">Hi, {username}</span>
                </div>
                <button
                  onClick={logoutHandler}
                  className="flex items-center space-x-2 bg-white border border-gray-200 
                           text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 
                           hover:border-gray-300 transition-all duration-200 font-medium"
                >
                  <LogOut size={18} />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => navigate("/login")}
                className="flex items-center space-x-2 bg-linear-to-r from-blue-600 to-blue-700 
                         text-white px-5 py-2.5 rounded-lg hover:from-blue-700 hover:to-blue-800 
                         shadow-sm hover:shadow-md transition-all duration-200 font-medium"
              >
                <LogIn size={18} />
                <span>Login</span>
              </button>
            )}
          </div>

       
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-gray-600 hover:text-gray-900 
                     hover:bg-gray-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

    
      {isOpen && (
        <div className="md:hidden border-t border-gray-100 shadow-lg">
          <div className="flex flex-col px-4 py-4 space-y-2">
            
            <Link
              to="/createProduct"
              onClick={() => setIsOpen(false)}
              className="flex items-center space-x-3 text-gray-700 hover:text-blue-600 
                       hover:bg-blue-50 px-4 py-3 rounded-lg transition-colors"
            >
              <PlusCircle size={20} />
              <span className="font-medium">Create Product</span>
            </Link>

        
            <div className="w-full">
              <Drawer />
            </div>

            <div className="h-px bg-gray-200 my-2" />

            {isAuthenticated ? (
              <>
              
                <button
                  onClick={() => {
                    logoutHandler()
                    setIsOpen(false)
                  }}
                  className="flex items-center space-x-3 text-gray-700 hover:text-red-600 
                           hover:bg-red-50 w-full px-4 py-3 rounded-lg transition-colors"
                >
                  <LogOut size={20} />
                  <span className="font-medium">Logout</span>
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  navigate("/login")
                  setIsOpen(false)
                }}
                className="flex items-center space-x-3 bg-linear-to-r from-blue-600 to-blue-700 
                         text-white w-full px-4 py-3 rounded-lg hover:from-blue-700 hover:to-blue-800 
                         transition-all duration-200 font-medium"
              >
                <LogIn size={20} />
                <span>Login</span>
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
