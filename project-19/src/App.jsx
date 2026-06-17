import { useState } from 'react'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const[color, setColor] = useState("black");
  return (
    <>
      <div className='h-screen w-full duration-200 ' style={{backgroundColor : color}}>
        <div className=' fixed bottom-5 left-5 right-5 h-17 flex justify-center items-center  gap-5 rounded-lg border-black bg-blue-500'>
        <button onClick={() => { setColor("red")}} className='rounded-full text-white border-black bg-red-600 h-12 w-15'>red</button>
        <button onClick={() => { setColor("green")}} className='rounded-full text-white border-black bg-green-600 h-12 w-15'>green</button>
        <button onClick={() => { setColor("orange")}} className='rounded-full text-white border-black bg-orange-600 h-12 w-15'>orange</button>
        <button onClick={() => { setColor("violet")}} className='rounded-full text-white border-black bg-violet-600 h-12 w-15'>violet</button>
        <button onClick={() => { setColor("pink")}} className='rounded-full text-white border-black bg-pink-950 h-12 w-15'>pink</button>
        </div>
        
      </div>
    </>
  )
}

export default App
