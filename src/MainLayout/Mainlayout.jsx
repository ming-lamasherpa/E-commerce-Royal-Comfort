// --- START OF FILE Mainlayout.jsx ---
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from './../components/Navbar/Navbar.jsx';
import Footer from './../components/Footer/Footer.jsx';
import Home from "../Pages/Home/Home.jsx";
import Auth from "../Pages/Home/Auth/Auth.jsx";
import Login from "../Pages/Home/Auth/Login/Login.jsx";
import Register from "../Pages/Home/Auth/Register/Register.jsx";
import Error from "../Pages/Home/Error/Error.jsx";
import AuthCheck from "../AuthCheck/AuthCheck.jsx";
import Shop from "../Pages/Shop/Shop.jsx";

import Product from "../Pages/Product/Product.jsx";
import About from "../Pages/About/About.jsx";
import Contact from "../Pages/Contact/Contact.jsx";


const Mainlayout = () => {
  return (
    <BrowserRouter>
      {/* Navbar */}
      <Navbar />
      <Routes>
        {/* Protected route (if you want home to be protected) */}
        <Route
          path="/"
          element={
            <AuthCheck>
              <Home />
            </AuthCheck>
          }
        />

        {/* Public routes */}
        <Route path="/shop" element={<Shop />} />
        <Route path="/shop/:category" element={<Shop />} /> {/* Route for category-based filtering */}
        
        
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faqs" element={<Error />} /> {/* Placeholder for FAQs, can create a dedicated component later */}
        <Route path="/help" element={<Error />} /> {/* Placeholder for Help, can create a dedicated component later */}

            <Route path="/product/:id" element={<Product />} /> {/* Route for a single product */}
        {/* Auth routes */}
        <Route path="auth" element={<Auth />}>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        {/* Not found route */}
        <Route path="*" element={<Error />} />
      </Routes>
      {/* Footer */}
      <Footer />
    </BrowserRouter>
  );
};

export default Mainlayout;
// --- END OF FILE Mainlayout.jsx ---