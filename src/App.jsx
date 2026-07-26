import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import Navbar from "./components/Navbar/Navbar";
import Herosection from "./components/Herosection/Herosection"
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    
    <>
      <Navbar />
      <Herosection />
    </>

    
    
  )
}

export default App
