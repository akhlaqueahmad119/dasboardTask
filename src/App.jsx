import { useState } from 'react'
import './App.css'
import Header from './component/Header/Header'
import SideBar from './component/siderBar/SideBar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='main-box'> 
      <SideBar />
      <Header/>
    </div>
  )
}

export default App
