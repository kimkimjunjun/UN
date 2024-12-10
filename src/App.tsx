import React from 'react'
import './App.css'
import Layout from './components/Layout/Layout'
import Login from './components/Login/Login'

const App: React.FC = () => {
  return (
    <Layout>
      <Login />
    </Layout>
  )
}

export default App
