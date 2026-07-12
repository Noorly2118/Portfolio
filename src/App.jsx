import { useState } from 'react'
import {Routes,Route} from "react-router-dom"
import Home from "./pages/Home"
import Footer from "./component/footer/Footer"
import Navbar from './component/navbar/Navabar'
import About from "./pages/About"
import Contact from './pages/contact/Contact'
import ProjectShowcase from './pages/ProjectShowcase/ProjectShowcase'
import ElayTrading from './pages/ProjectShowcase/elay-trading'
import PharmacyProject from './pages/ProjectShowcase/pharmacy-ims'
import ScrollToTop from './component/ScrollToTop'


function App() {
 
  return (
    <>
    <Navbar/>
        <ScrollToTop/>

<Routes>
   <Route path="" element={<Home/>}/>
    <Route path="/about" element={<About/>}/>
    <Route path="/contact" element={<Contact/>}/>
    <Route path="/projects" element={<ProjectShowcase/>}/>
    <Route path="/projects/elay-trading" element={<ElayTrading/>} />
    <Route path="/projects/pharmacy-ims" element={<PharmacyProject/>}/>
   </Routes>
   <Footer />
    </>
  )
}

export default App
