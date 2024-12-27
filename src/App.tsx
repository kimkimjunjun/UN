import React, { useState } from 'react'
import './App.css'
import Layout from './components/Layout/Layout'
import Login from './components/Login/Login'
import MainPage from './components/Main/MainPage'
import Alarm from './components/Alarm/Alarm'
import Mypage from './components/Mypage/Mypage'
import SelectPlanning from './components/Lecture/SelectPlanning'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import SpeechInfo from './components/Lecture/Speech/SpeechInfo'
import LectureInfo from './components/Lecture/Lect/LectureInfo'
import AdminPage from './components/Admin/AdminPage'
import SpeechVolunteer from './components/Admin/SpeechVolunteer'
import LectureVolunteer from './components/Admin/LectureVolunteer'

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
        <Route
          path="/lecture"
          element={
            <Layout>
              {isLoggedIn ? (
                <SelectPlanning/>
              ) : (
                <Navigate to="/" replace />
              )}
            </Layout>
          }
        />
        <Route
          path="/speechinfo"
          element={
            <Layout>
              <SpeechInfo/>
            </Layout>
          }
        />
        <Route
          path="/lectureinfo"
          element={
            <Layout>
              <LectureInfo/>
            </Layout>
          }
        />
        <Route
          path="/admin"
          element={
            <Layout>
              {isLoggedIn ? (
                <AdminPage/>
              ) : (
                <Navigate to="/" replace />
              )}
            </Layout>
          }
        />
        <Route
          path="/admin/speech-volunteer"
          element={
            <Layout>
              <SpeechVolunteer/>
            </Layout>
          }
        />
        <Route
          path="/admin/lecture-volunteer"
          element={
            <Layout>
              <LectureVolunteer/>
            </Layout>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
