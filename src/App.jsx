import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Profile from './components/Profile';
import './index.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="flex justify-center items-center h-screen bg-gray-100">
      <Profile name="BanuPraveena" age={30} city="Hosur" />
      {/* If you want to test with default values, uncomment the next line */}
      {/* <Profile /> */}
    </div>
    </>
  )
}

export default App;
