import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import { Routes, Route } from "react-router-dom"


function App() {
  console.log("React App Loaded");
  const [count, setCount] = useState(0)

  return (
    <>
    
     <Navbar/>
      <h1>Welcome to Food Factory 🍔</h1>
      <Routes>
             <Route path="/" element={<Home/>} />
      </Routes>
      
    </>
  )
}

export default App
