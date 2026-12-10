import { Route, Routes } from 'react-router-dom'
import './App.css'
import UserLogin from './pages/UserLogin'
import UserRegister from './pages/UserRegister'
import Home from './pages/Home'
import AddProject from './pages/AddProject'
import ViewProject from './pages/ViewProject'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<UserLogin />} />
      <Route path="/register" element={<UserRegister />} />
      <Route path="/add" element={<AddProject />} />
      <Route path="/view" element={<ViewProject />} />
    </Routes>
  )
}

export default App