import { Outlet } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import './index.css'

function App() {
  return (
    <div className='flex w-full max-h-full min-h-screen bg-(--color-bg) '>
      <Sidebar />
      <Outlet />
    </div>
  )
}

export default App
