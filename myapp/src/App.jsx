import './App.css'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import SignUp from './pages/SignUp/SignUp';
import Login from './pages/Login/Login';
import Home from './pages/Home/Home';
import Dashboard from './pages/Dashboard/Dashboard';
import Task from './pages/Task/Task';
import MainLayout from './Layout/MainLayout';
import Habit from './pages/Habit/Habit.jsx';
import RedeemPointsPage from './pages/Redeem/Redeem.jsx';
import SubscriptionPage from './pages/SubscriptionPage/SubscriptionPage.jsx';
import PaymentPage from './pages/PaymentPage/PaymentPage.jsx';

function App() {

  return (
    <>
      <Router>
      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<Home/>} />

         {/* Auth pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp/>} />

        {/*Payment Page */}
        
         
         {/* Protected routes with side panel */}
         <Route path="/app" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="task" element={<Task />} />
          <Route path="habit" element={<Habit />} />
          <Route path="redeem" element={<RedeemPointsPage/>}/>
          <Route path="subscription" element={<SubscriptionPage/>}/>
          
        {/*   <Route path="redeem" element={<Redeem />} />
          <Route path="subscription" element={<Subscription />} /> */}
        </Route>
        
      </Routes>
    </Router>

        
    </>
  )
}

export default App
