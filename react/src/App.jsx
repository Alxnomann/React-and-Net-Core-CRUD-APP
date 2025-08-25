import React from 'react'
import Navbar from './componets/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Person from '../src/componets/person/Person'
import About from './pages/About'
import NotFound from './pages/NotFound'
import { Toaster } from 'react-hot-toast'


const App = () => {
  return (
   <>
 
<Navbar/>
   <Routes>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="person" element={<Person />} />
        <Route path="*" element={<NotFound />} />

      </Routes>
       <Toaster />
   </>
  )
}

export default App