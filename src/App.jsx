import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Inventory from './Pages/Inventory'
import AddProductForm from './Pages/AddProductForm'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/about' element={<About/>}></Route>
          <Route path='/inventory' element={<Inventory />}></Route>
          <Route path='/form' element={<AddProductForm/>}></Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App