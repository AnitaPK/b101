import React, { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Register from './pages/Register'
import './App.css'
import Login from './pages/Login'
import Dashborad from './pages/Dashborad'
import ProductDetails from './components/ProductDetails'

const App = () => {
  const [loggedUser, setLoggedUser] = useState()
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/register' element={<Register />}></Route>
        <Route path='/' element={<Login setLoggedUser={setLoggedUser} />}></Route>
        <Route path='/dashboard' element={<Dashborad loggedUser={loggedUser} setLoggedUser={setLoggedUser} />}></Route>
        <Route path='/dashboard/product-details/:ID' element={<ProductDetails />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App