import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignUp from './pages/SignUp/SignUp';
import Login from './pages/Login/Login';
import Home from './pages/Home/Home';
import Dashboard from './pages/Dashboard/Dashboard';
import Task from './pages/Task/Task';

function App() {

  return (
    <>
      <Router>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp/>} />
        <Route path='/dashboard' element={<Dashboard/>} />
        <Route path='/taskPage' element={<Task/>} />
      </Routes>
    </Router>

        
    </>
  )
}

export default App
