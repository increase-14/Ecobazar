import Home from './pages/Home'
import { Routes, Route } from "react-router-dom";
import Detail from './pages/Detail';
import Shoping from './pages/Shoping';


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/detail/:id" element={<Detail/>} />
        <Route path="/shoping" element={<Shoping/>} />
      </Routes>
    </>
  )
}

export default App
