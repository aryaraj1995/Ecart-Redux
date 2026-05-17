
import Footer from "./components/Footer";
import Home from "./pages/Home"
import Wishlist from "./pages/Wishlist"
import Cart from "./pages/Cart"
import { Route, Routes } from "react-router-dom";
import View from "./pages/View";
import PageNotFound from "./pages/PageNotFound";
function App() {
  

  return (
    <>
    
     <Routes>
      <Route path="/" element={<Home/>}/><Route/>
       <Route path="/Wishlist" element={<Wishlist/>}/><Route/>
        <Route path="/Cart" element={<Cart/>}/><Route/>
        <Route path="/product/:id" element={<View/>}/><Route/>
        <Route path="/*" element={<PageNotFound/>}/><Route/>
     </Routes>
     <Footer/>
    </>
  )
}

export default App
