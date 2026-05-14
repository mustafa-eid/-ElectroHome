import { Routes, Route, useLocation } from 'react-router'
import { StoreProvider } from '@/context/StoreContext'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Home from '@/pages/Home'
import Products from '@/pages/Products'
import ProductDetail from '@/pages/ProductDetail'
import Cart from '@/pages/Cart'
import Checkout from '@/pages/Checkout'
import Wishlist from '@/pages/Wishlist'
import Account from '@/pages/Account'
import About from '@/pages/About'
import Contact from '@/pages/Contact'
import Policies from '@/pages/Policies'
import NotFound from '@/pages/NotFound'
import { AnimatePresence, motion } from 'framer-motion'

export default function App() {
  return (
    <StoreProvider>
      <div className="min-h-screen bg-[#0A0A0B] text-[#F5F5F7] overflow-x-hidden relative w-full">
        <Navbar />
        <main className="w-full relative">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:category" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/account" element={<Account />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/policies" element={<Policies />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </StoreProvider>
  )
}
