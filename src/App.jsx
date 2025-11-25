import { useState, useEffect } from 'react'
import {BrowserRouter, Routes,Route} from "react-router-dom"
import './index.css'
import Index from './components/Index'
import Experience from './components/Experience'
import Platform from './components/Platform'
import Support from "./components/Support"
import LanguageContext from './components/Contexts'

function App() {
  const [isEnglish, setIsEnglish] = useState(true)

  useEffect(() => {
    console.log("howdy")
  }, [isEnglish])

  return (
    <>
      <LanguageContext.Provider value={isEnglish} />
      <BrowserRouter>
            <Routes>
                <Route path="/" element={<Index setIsEnglish={setIsEnglish} />} />
                <Route path="/experience" element={<Experience setIsEnglish={setIsEnglish} />} />
                <Route path="/platform" element={<Platform setIsEnglish={setIsEnglish} />} />
                <Route path="/support" element={<Support setIsEnglish={setIsEnglish} />} />

            </Routes>
      </BrowserRouter>
      
    </>
  )
}

export default App
