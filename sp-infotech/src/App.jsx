import { useState, useCallback } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import WhatsAppButton from './components/WhatsAppButton'
import SplashScreen from './components/SplashScreen'

function App() {
  const [splashDone, setSplashDone] = useState(false)

  const handleSplashComplete = useCallback(() => {
    setSplashDone(true)
  }, [])

  if (!splashDone) {
    return <SplashScreen onComplete={handleSplashComplete} />
  }

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      <WhatsAppButton />
    </>
  )
}

export default App
