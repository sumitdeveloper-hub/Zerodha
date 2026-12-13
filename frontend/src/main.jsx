import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import HomePage from './landing_page/home/Homepage.jsx'
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Signup from './landing_page/signup/SignUp.jsx';
import Login from './landing_page/signup/login.jsx';
import Support from './landing_page/support/SupportPage.jsx';
import About from './landing_page/about/AboutPage.jsx';
import Products from './landing_page/products/ProductPage.jsx';
import Pricing from './landing_page/pricing/PricingPage.jsx';
import Navbar from './landing_page/Navbar.jsx';
import Footer from './landing_page/Footer.jsx';
import NotFound from "./landing_page/NotFound.jsx";

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Navbar />
  <Routes>
    <Route path="/" element={<HomePage/>}></Route>
    <Route path="/signUp" element={<Signup/>}></Route>
    <Route path="/login" element={<Login />} />
    <Route path="/about" element={<About/>}></Route>
    <Route path="/products" element={<Products/>}></Route>
    <Route path="/pricing" element={<Pricing/>}></Route>
    <Route path="/support" element={<Support/>}></Route> 
    <Route path="/*" element={<NotFound/>}></Route>
    
  </Routes>
  <Footer />
  </BrowserRouter>
)
