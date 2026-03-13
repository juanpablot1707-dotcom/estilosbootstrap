import MenuVertical from "./components/MenuVertical"
import InicioRB from "./components/InicioRB"
import CardRB from "./components/CardRB"

import { Routes, Route } from "react-router-dom"

function App() {
  return (
    <div style={{display:"flex"}}>

      <MenuVertical />

      <div style={{marginLeft:"20px"}}>

        <Routes>

          <Route path="/" element={<InicioRB />} />

          <Route path="/card" element={<CardRB />} />

        </Routes>

      </div>

    </div>
  )
}

export default App
