import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './Components/Header'
import { Route, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'

function App() {
  

  return (
    <>
      <div className='App'>
        <Header/>
        <main>
          <Routes>
            <Route path='/' element={<HomePage/>} />
            
          </Routes>
        </main>
      </div>
    </>
  );
}

export default App
