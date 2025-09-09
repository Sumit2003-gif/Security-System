import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './Componet/Navbar'
import Home from './Pages/Home'
import About from './Pages/About'
import Footer from './Componet/Footer'
import AboutTeam from './Pages/AboutTeam'
import Services from './Pages/Service'
import ServicePage from './Pages/ServicePage'
import OurBlog from './Pages/OurBlog'
import BlogStandard from './Pages/BlogStandard'
import BlogDetail from './Componet/BlogDetail'
import ProtectedHome from './Pages/ProtectedHome'
import Contact from './Pages/Contact'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/team" element={<AboutTeam />} />
        <Route path="/contacts" element={<Contact/>} />
        <Route path="/services" element={<Services />} />
<Route path="/service/:id" element={<ServicePage />} />
        <Route path="/blog" element={<OurBlog />} />
        <Route path="/blog-standard" element={<BlogStandard />} />
        <Route path='/package' element={<ProtectedHome/>}/>

        {/* 👇 Dynamic blog detail route */}
        <Route path="/blog/:id" element={<BlogDetail />} />

        <Route path="/shop" element={<h1>Shop Page</h1>} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
