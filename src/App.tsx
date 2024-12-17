import React, { useState } from 'react'
import './App.css'
import Layout from './components/Layout/Layout'
import Login from './components/Login/Login'
import MainPage from './components/Main/MainPage'
import Alarm from './components/Alarm/Alarm'
import Mypage from './components/Mypage/Mypage'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const handleLogin = () => {
    setIsLoggedIn(true)
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/" 
          element={
            <Layout>
              {isLoggedIn ? (
                <Navigate to="/main" replace />
              ) : (
                <Login onLogin={handleLogin} />
              )}
            </Layout>
          } 
        />
        <Route 
          path="/main/*" 
          element={
            <Layout>
              {isLoggedIn ? (
                <MainPage />
              ) : (
                <Navigate to="/" replace />
              )}
            </Layout>
          } 
        />
        <Route 
          path="/alarm" 
          element={
            <Layout>
              {isLoggedIn ? (
                <Alarm />
              ) : (
                <Navigate to="/" replace />
              )}
            </Layout>
          } 
        />
        <Route 
          path="/mypage" 
          element={
            <Layout>
              {isLoggedIn ? (
                <Mypage />
              ) : (
                <Navigate to="/" replace />
              )}
            </Layout>
          } 
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
