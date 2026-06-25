import { useState } from 'react'
import UserContextProvider from './context/UserContextProvider'

import './App.css'
import Login from './components/Login'
import Profile from './components/Profile'

function App() {
  

  return (
    <UserContextProvider>
      
      <Login/>
      <br />
      <Profile/>
    </UserContextProvider>
  )
}

export default App
