import React, { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import './App.css'
import Home from './Components/Home/Home'
import ProductDetails from './Forms/Sell/ProductDetails/ProductDetails'
import ForgetPass from './Pages/Forgetpassword/ForgetPass'
import BooksForm from './Forms/Sell/BooksForm/BooksForm'
import ElectronicsForm from './Forms/Sell/ElectronicsForm/ElectronicsForm'
import NotesForm from './Forms/Sell/NotesForm/NotesForm'
import EmailVerify from './Components/EmailVerify/EmailVerify'
import AccessoriesForm from './Forms/Sell/Accessories/Accessories'
import { Route, Routes } from 'react-router-dom'
import Login from './Pages/Login/Login'
import SignUp from './Pages/SignUp/SignUp'
import EmailVerication from './Components/EmailVerification/EmailVerication'
import Buycomponent from './Components/BuyComponent/Buycomponent'

const App = () => {


  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/sell' element={<ProductDetails/>}/>
      <Route path='/login' element={<Login/>}/>
       <Route path='/signup' element={<SignUp/>}/>
       <Route path='/verify-email' element={<EmailVerify/>}/>
       <Route path='/forgot-password' element={<EmailVerication/>}/>
       <Route path='/products' element={<Buycomponent/>}/>
    </Routes>
  )
}

export default App
