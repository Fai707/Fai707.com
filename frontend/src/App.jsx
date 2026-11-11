import { useState } from 'react'
import Logo from './assets/Logo.png'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="Logo">
        <img src={Logo} alt="Logo" className="logo-main" />
        <img src={Logo} alt="" className="logo-blur" aria-hidden="true" />
      </div>
      <h1>Not ready yet :)</h1>
    </>
  )
}

export default App
