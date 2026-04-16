import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './Login.css';
import logins from '../../assets/login.jpg';
import { MdEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const sendData = async (data) => {
    try {
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        navigate('/');
      } else {
        alert(result.message);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendData({ email, password });
  };

  return (
    <div className='login'>
      <div className="page">
        <h2>Login</h2>

        <form className='login-form' onSubmit={handleSubmit}>
          <div className='form-group'>

            <div className="input-box">
              <MdEmail className="icon" />
              <input
                type='email'
                required
                placeholder='Email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-box">
              <FaLock className="icon" />
              <input
                type='password'
                required
                placeholder='Password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="main-div">
              <div className="remember">
                <input type="checkbox" id="remember" />
                <label htmlFor="remember">Remember Me</label>
              </div>
              <div className="forgot">
                <Link to="/forgot-password">Forgot Password?</Link>
              </div>
            </div>

          </div>

          <button type='submit'>Login</button>
        </form>

        <div className="register">
          <p>Don't have an account? <Link to="/signup">Register</Link></p>
        </div>
      </div>

      <div className="pic">
        <img src={logins} alt="login" />
      </div>
    </div>
  );
};

export default Login;
