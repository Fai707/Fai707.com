import { useState } from 'react'
import Logo from './assets/Logo.svg'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <div className="Logo">
          <img src={Logo} className="base" width="170" height="179" alt="" />
        </div>
        <h1>
          Fai707
        </h1>
    </>
  )
}

export default App
