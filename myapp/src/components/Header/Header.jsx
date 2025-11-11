import './header.css';
import logoRT from './/..//..//assets/logoRT.png';
import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";

const Header = () => {
    const defList = ["Progress Charts", "Habit Tracking", "Task tracker", "Productivity insights", "Daily wins"];
    const n = defList.length;
    const [wordInd, setWordInd] = useState(0);

      useEffect(()=>{
           const timer = setInterval(()=>{
            setWordInd(prevsetWordInd => (prevsetWordInd + 1)%n);
        
           }, 1000)
           return () => clearInterval(timer);
        },[])

    return(
        <div className="header">
            <div className="header-box">
                <div className='logo'>
                    <div className='logo-container'>
                        <img src={logoRT} className='logo-img'/>
                    </div>
                    <p className='logoText'>RiseTracker</p>
                </div>
                <div>
                    <button className='btn-1'> <Link to="/login" style={{color:'white', fontWeight:'200', textDecoration:'none'}}>Login</Link> </button>
                   
                </div>
            </div>
            <div className='header-content'>
                  <div className='headerText1'>
                  <h1>Become Your Best Self and Track Your Rise with </h1>
                  <h1 key={wordInd} className="wordInd">{defList[wordInd]}</h1>
                  </div>
                  <h1>Track... Grow... Rise...</h1>
                  <br></br>
            </div>
        </div>
    )
}
export default Header;