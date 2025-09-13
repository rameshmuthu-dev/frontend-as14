import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboards from './pages/Dashboards'
import ProtectedRoutes from './components/ProtectedRoutes'
import Home from './pages/Home'




const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/dashboard/*' element={
          <ProtectedRoutes>
            <Dashboards />
          </ProtectedRoutes>

        } />
        <Route path='/home' element={
          <ProtectedRoutes>
            <Home />
          </ProtectedRoutes>
        } />


      </Routes>
    </div>
  )
}

export default App
