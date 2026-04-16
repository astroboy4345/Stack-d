import React from 'react'
import { useState } from 'react'
import './ForgetPass.css'

const ForgetPass = () => {
  const [email, setEmail] = useState("");
  const [password, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    try {
        const response = await fetch("/api/auth/reset-password", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })
        });

        if (response.ok) {
             window.location.href = `/verify-email?email=${encodeURIComponent(email)}`;
        } else {
            alert("Password reset failed");
        }
    } catch (error) {
        console.error("Error resetting password:", error);
        alert("An error occurred. Please try again later.");
    }

  }

  return (
    <div className='forget-main'>
      <h2>Forget Password</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Enter your new password"
          value={password}
          onChange={(e) => setNewPassword(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Confirm your new password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
        <button type="submit">Send OTP</button>
      </form>
    </div>
  )
}

export default ForgetPass

