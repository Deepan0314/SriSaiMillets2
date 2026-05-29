import { BrowserRouter,Route,Routes } from "react-router-dom";
import { FloatingNav } from "./components/layout/FloatingNav";
import { Home } from "./pages/Home";
import { Products } from "./pages/Products";
import { About } from "./pages/About";
import { Contact } from "./pages/Contact";
import { Login } from "./pages/Login";
import { Footer } from "./components/layout/Footer";
import ScrollTop from './components/ScrollTop.tsx';
export function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}
    >
      <ScrollTop/>
      <div className="relative flex flex-col min-h-screen">

        <FloatingNav />

        <main className="flex-grow">
          
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>

        <Footer />

      </div>
    </BrowserRouter>
  )
}