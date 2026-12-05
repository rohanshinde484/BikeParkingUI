import { useState } from 'react'
import './App.css'
import Bye from './components/bye'
import Welcom from './components/welcom'
import Login from './components/login'
function App() {
  const [activeTab, setActiveTab] = useState('login')

return (
  <div className='layout'>
    <div className='sidebar'>
      <div className='sidebarname'>Parkings.pro</div>
      <button className='nav-btn' onClick={() =>{setActiveTab('login')}}>Login</button>
      <button className='nav-btn' onClick={()=>{setActiveTab('bye')}}>Bye</button>
      <button className='nav-btn'onClick={()=>{setActiveTab('welcome')}}>Welcome</button>
    </div>

    <div className='main'>
      <div className='navbar'>
        
      </div>
      {/* main content goes here later */}
           <div>
        {activeTab === 'login' && <Login />}
        {activeTab === 'bye' && <Bye />}
        {activeTab === 'welcome' && <Welcom />}
      </div>
    </div>
  </div>
)
}

export default App
