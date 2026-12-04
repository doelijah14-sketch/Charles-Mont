import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/300-italic.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { CartProvider } from "./context/CartContext";
import { Header } from "./components/site/Header";
import { Footer } from "./components/site/Footer";
import { CartDrawer } from "./components/site/CartDrawer";
import { SmoothScroll } from "./components/site/SmoothScroll";
import { Intro } from "./components/site/Intro";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Lookbook from "./pages/Lookbook";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Bag from "./pages/Bag";

function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <SmoothScroll />
        <Intro />
        <div className="grain" aria-hidden />
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/lookbook" element={<Lookbook />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/bag" element={<Bag />} />
          <Route path="*" element={<Home />} />
        </Routes>
        <Footer />
        <CartDrawer />
        <Toaster position="bottom-center" toastOptions={{ style: { borderRadius: 0, fontFamily: "Plus Jakarta Sans" } }} />
      </CartProvider>
    </BrowserRouter>
  );
}

export default App;
