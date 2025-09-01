import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../src/login";
import Landingpage from "../src/landingpage";
import SignupPage from "../src/signuppage";
import HomePage from "../src/homepage";
import ProductListPage from "../src/productlistpage";
import Cart from "../src/cart";
import ProductDetailPage from "../src/productdetailpage";
import ProfilePage from "../src/profilepage";
import AdminHome from "../src/adminhome";
import AdminLogin from "../src/adminlogin";
import AdminNavbar from "../src/adminnavbar";
import WishList from "../src/wishlist";
import AdminProduct from "../src/adminproduct";
import AddProduct from "../src/addproduct";
import Order from "../src/order";
import OrderHistory from '../src/orderhistory';
import ProductUpdate from "../src/productupdate";
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Landingpage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/products" element={<ProductListPage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/wishlist" element={<WishList />} />
        <Route path="/order" element={<Order />} />
        <Route path="/adminhome" element={<AdminHome />} />
        <Route path="/adminlogin" element={<AdminLogin />} />
        <Route path="/adminnavbar" element={<AdminNavbar />} />
        <Route path="/adminproduct" element={<AdminProduct />} />
        <Route path="/addprod" element={<AddProduct />} />
        <Route path="/orderhistory" element={<OrderHistory />} />
        {/* The correct ProductUpdate route: */}
        <Route path="/productupdate/:id" element={<ProductUpdate />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
