import './SignUp.css';
import SignUp1 from '..//..//assets/signUp1.png';
import '..//..//components/Header/Header.css';
import logoRT from './/..//..//assets/logoRT.png';
import { useState } from "react";
import { FaUser, FaEnvelope, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";

const SignUp = () => {
    const [showPassword, setShowPassword] = useState(false);
    const [userName, setUserName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleSignUp = async (e)=>{
       e.preventDefault();
       try {
      const response = await axios.post("http://localhost:5000/api/auth/signup", {
        userName,
        email,
        password
      });
    //   console.log(response.data);
      if (response.data.message === "User created") {
        // console.log("created");
        setMessage("✅ Account Created Successfully!");
      }
    } catch (error) {
      console.log(error);
      if (error.response && error.response.data) {
        setMessage(`⚠️ ${error.response.data.message}`);
      } else {
        setMessage("⚠️ Something went wrong try again!");
      }
    }
    };

    return(
        <div className='outer-form-container'>
            <div className='SignUp-container'>
                <form className='form-container' onSubmit={handleSignUp}>
                    <h1>Sign Up</h1>
                    <div className="input-box">
                        <FaUser className="icon" />
                        <input placeholder='Username' type="text" value={userName} onChange={(e)=>setUserName(e.target.value)} required/>
                    </div>

                    <div className="input-box">
                        <FaEnvelope className="icon" />
                        <input placeholder='Email' type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required/>
                    </div>

                    <div className="input-box">
                        <input 
                        placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)} required
                        type={showPassword ? "text" : "password"} 
                        />

                        {showPassword ? (
                        <FaEye 
                            className="eye-icon" 
                            onClick={() => setShowPassword(false)}
                        />
                        ) : (
                        <FaEyeSlash
                            className="eye-icon"
                            onClick={() => setShowPassword(true)}
                        />
                        )}
                    </div>

                    <button className='signUp-btn'>Sign Up</button>
                    {message && <p style={{ marginTop:"0px", marginBottom:"0px", color: "white" }}>{message}</p>}
                    <p>Already have an Account?  <Link to="/login" className='signLogin'>Sign In</Link> </p>
                </form>

                <div className='SignUpRight-container'>
                        <div className='signUplogo'>
                                                    <div className='signUplogo-container'>
                                                        <img src={logoRT} className='logo-img'/>
                                                    </div>
                                                    <p className='signUplogoText'>RiseTracker</p>
                        </div>
                        <h2 style={{marginTop:"10px", marginLeft:"5px", color:"rgb(135 148 159)"}}>Welcome To RiseTracker</h2>
                        <p style={{marginLeft:"5px"}}>Share your details to get started — your journey </p>
                        <p style={{ marginLeft:"5px",marginTop:"0px",marginBottom:"10px"}}>begins here right now!!.</p>
                        <div className='signUpImg-container'>
                                <img src={SignUp1} className='signUpImg'/>
                        </div>
                </div>
           </div>
        </div>
    )
}

export default SignUp;