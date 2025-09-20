import { useState } from 'react'
import Home from './pages/Home'
import { Routes, Route } from "react-router-dom";
import Detail from './pages/Detail';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail" element={<Detail/>} />
      </Routes>
    </>
  )
}

export default App
