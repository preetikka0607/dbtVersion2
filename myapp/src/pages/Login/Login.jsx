import './Login.css';
import '..//SignUp/SignUp.css';
import LoginImg from '..//..//assets/logIn.png';   // use your own image
import logoRT from '..//..//assets/logoRT.png';
import { useState, useRef } from "react";
import { FaUser, FaLock, FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router-dom";
import axios from "axios";
import AuthPopUp from '../../components/AuthPopUp/AuthPopUp';
import { useNavigate } from "react-router-dom";
import ToastContainer from "../../components/Toast/ToastContainer";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [popup, setPopup] = useState({ show: false, message: "", type: "" });
  const navigate = useNavigate();
  const toastRef = useRef();

  const showMessage = (msg, tp="error") => {
    setPopup({ show: true, message: msg, type: tp });
  };
 
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password
      });

      console.log(response.data);

      // check success using message OR user object
      if (response.data.user) {
        // alert("✅ Login Successful!");
           // Store JWT token
          localStorage.setItem("token", response.data.token);

          // ⭐ Store userId here
          localStorage.setItem("userId", response.data.user.id);
          console.log(localStorage.getItem("userId"));
        // showMessage("Login Successful", "success");
        toastRef.current.show("You've Logged in Successfully!!","success");
        setTimeout(() => {
        navigate("/app");  // ✅ redirect happens here
      }, 800);
        // navigate or store user in state/localStorage
      } else {
        // alert("⚠️ Login failed!");
        // showMessage("Login Failed");
        toastRef.current.show("Login Failed","error");
      }
    } catch (error) {
    //   alert(error.response?.data?.message || "Something went wrong");
      const alrttext = error.response?.data?.message || "Something went wrong";
      toastRef.current.show(alrttext,"error");
      // showMessage(alrttext);
    }
};

  return (
    <div className='outer-form-container'>
      <ToastContainer ref={toastRef} />
        {/* {popup.show && (
        <AuthPopUp 
          message={popup.message} 
          type={popup.type}
          onClose={() => setPopup({ ...popup, show: false })}
        />
      )} */}
      <div className='SignUp-container'>

        {/* LEFT SIDE */}
        <div className='LoginLeft-container'>
          <div className='signUplogo'>
            <div className='signUplogo-container'>
              <img src={logoRT} className='logo-img' />
            </div>
            <p className='signUplogoText'>RiseTracker</p>
          </div>

          <h2 style={{ marginTop:"10px", marginLeft:"5px", color:"rgb(135 148 159)" }}>Welcome Back!</h2>
          <p style={{ marginLeft:"5px" }}>Log in with your details to continue your journey</p>
          <p style={{ marginLeft:"5px", marginTop:"0px", marginBottom:"10px" }}>towards productivity and growth.</p>

          <div className='signUpImg-container'>
            <img src={LoginImg} className='loginImg'/>
          </div>
        </div>

        {/* RIGHT SIDE FORM */}
        <form className='form-container' style={{ alignItems:"flex-start" }} onSubmit={handleLogin}>
          <h1>Login</h1>

          <div className="input-box">
            <FaUser className="icon" />
            <input placeholder='Email' type="text" value={email} onChange={(e)=>setEmail(e.target.value)}/>
          </div>

          <div className="input-box">
            <input
              placeholder='Password' value={password} onChange={(e)=>setPassword(e.target.value)}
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

          <button className='signUp-btn'>Login</button>
          <p>Don't have an Account?  <Link to="/signup" className='signLogin'>Sign Up</Link> </p>
        </form>

      </div>
    </div>
  )
}

export default Login;
