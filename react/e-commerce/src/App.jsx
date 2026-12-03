import React, { useReducer, useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Register from './pages/Register'
import './App.css'
import Login from './pages/Login'
import Dashborad from './pages/Dashborad'
import ProductDetails from './components/ProductDetails'
import Cart from './pages/Cart'
import cartReducer, { initialState } from './cartReducer/cartReducer'

const App = () => {
  const [loggedUser, setLoggedUser] = useState()
  const [stateCart, dispatch] = useReducer(cartReducer, initialState)
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/register' element={<Register />}></Route>
        <Route path='/' element={<Login setLoggedUser={setLoggedUser} />}></Route>
        <Route path='/dashboard' element={<Dashborad 
        loggedUser={loggedUser} setLoggedUser={setLoggedUser} 
        dispatch={dispatch}
        cartLength={stateCart.cartLength}
        />}></Route>
        <Route path='/dashboard/product-details/:ID' element={<ProductDetails />}></Route>
        <Route path='/cart' element={<Cart stateCart={stateCart} dispatch={dispatch}/>}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App