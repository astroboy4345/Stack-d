import React, { useState } from 'react';
import './SignUp.css';
import signupImg from '../../assets/login.jpg';
import { MdEmail } from "react-icons/md";
import { FaLock, FaUser } from "react-icons/fa";
import { FaBuilding, FaLocationDot } from "react-icons/fa6";

const SignUp = () => {
  const [name, setName] = useState('');
  const [college, setCollege] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const sendData = async (data) => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:3000/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      if (!response.ok) {
        console.log('Error:', result);
        throw new Error(result.message || 'Failed to sign up');
      }

      // Redirect to Email Verify page with email query param
      window.location.href = `/verify-email?email=${encodeURIComponent(email)}`;

    } catch (error) {
      console.error('Error:', error.message);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    const formData = { name, college, address, email, password };

    sendData(formData);
  };

  return (
    <div className="login">
      <div className="page">
        <h2>Sign Up</h2>

        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">

            <div className="input-box">
              <FaUser className="icon" />
              <input
                type="text"
                placeholder="Full Name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="input-box">
              <FaBuilding className="icon" />
              <input
                type="text"
                placeholder="College"
                required
                value={college}
                onChange={(e) => setCollege(e.target.value)}
              />
            </div>

            <div className="input-box">
              <FaLocationDot className="icon" />
              <input
                type="text"
                placeholder="Address"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            <div className="input-box">
              <MdEmail className="icon" />
              <input
                type="email"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="input-box">
              <FaLock className="icon" />
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="input-box">
              <FaLock className="icon" />
              <input
                type="password"
                placeholder="Confirm Password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </div>

          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'Signing Up...' : 'Sign Up'}
          </button>
        </form>

        <div className="register">
          <p>
            Already have an account? <a href="/login">Login</a>
          </p>
        </div>

        <div className="oauth">
          <p>Sign up with:</p>
          <button>Google</button>
          <button>Facebook</button>
        </div>
      </div>

      <div className="pic">
        <img src={signupImg} alt="signup" />
      </div>
    </div>
  );
};

export default SignUp;
