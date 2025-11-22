import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Nav from './componenets/nav/Nav'
import './index.css'
import Index from './componenets/pages/Index'
import Footer from './componenets/footer/Footer'
import About from './componenets/pages/About'
import Services from './componenets/pages/Services'
import Rooms from './componenets/pages/Rooms'
import RoomsDetails from './componenets/pages/RoomsDetails'
import Checkout from './componenets/pages/Checkout'
import Blog from './componenets/pages/Blog'
import Contact from './componenets/pages/Contact'


function App() {

  return (
    <>
      <BrowserRouter>
        <Nav/>
        <Routes>
          <Route path='/' element={<Index/>}/>
          <Route path='/about' element={<About/>}/>
          <Route path='/services' element={<Services/>}/>
          <Route path='/rooms' element={<Rooms/>}/>
          <Route path='/rooms/:id' element={<RoomsDetails/>}/>
          <Route path='/checkout/:id' element={<Checkout/>}/>
          <Route path='/blog' element={<Blog/>}/>
          <Route path='/contact' element={<Contact/>}/>
        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
