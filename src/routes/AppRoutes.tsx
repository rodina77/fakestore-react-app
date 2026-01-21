import { Route, Routes } from "react-router-dom"
import ProductsPage from "../pages/ProductsPage"
import ProductDetailPage from "../pages/ProductDetailPage"
import CreateProduct from "../pages/CreateProductPage"
import LoginPage from "../pages/LoginPage"
import RegisterPage from "../pages/RegisterPage"
import ProtectedRoute from "./ProtectedRoute"
import AppLayout from "../layouts/AppLayout"

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/Register" element={<RegisterPage />} />

      <Route element={<AppLayout />}>
        <Route path="/" element={<ProductsPage />} />
        <Route path="/:id" element={<ProductDetailPage />} />

        <Route
          path="/createProduct"
          element={
            <ProtectedRoute>
              <CreateProduct />
            </ProtectedRoute>
          }
        />

        
      </Route>
    </Routes>
  )
}

export default AppRoutes
