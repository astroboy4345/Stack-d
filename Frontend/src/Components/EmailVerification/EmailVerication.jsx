import React, { useState } from "react";

const EmailVerification = () => {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [isOTPVerified, setIsOTPVerified] = useState(false);

  
   const handleResetPassword = async (e)=>{
       e.preventDefault();

       if (newPassword !== confirmPassword) {
         alert("Passwords do not match");
         return;
       }

       try {
         const response = await fetch(
           "http://localhost:3000/api/auth/reset-password",
           {
             method: "POST",
             headers: { "Content-Type": "application/json" },
             body: JSON.stringify({ email, password: newPassword }),
           }
         );

         if (response.ok) {
           alert("Password reset successfully");
           window.location.href = "/login";
         } else {
           alert("Error resetting password");
         }
       } catch (error) {
         console.error(error);
       }
   }

  const handleEmailSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:3000/api/auth/verify-email",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      if (response.ok) {
        alert("OTP sent to email");
        setIsEmailVerified(true);
      } else {
        alert("Email not registered");
      }
    } catch (error) {
      console.error(error);
    }
  };

  // 2️⃣ Verify OTP
  const handleOtpSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:3000/api/auth/verify-otp-password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, otp }),
        }
      );

      if (response.ok) {
        alert("OTP verified");
        setIsOTPVerified(true);
      } else {
        alert("Invalid OTP");
      }
    } catch (error) {
      console.error(error);
    }
  };



  return (
    <div>
      <h2>Email Verification</h2>

      {/* EMAIL FORM */}
      {!isEmailVerified && (
        <form onSubmit={handleEmailSubmit}>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">Verify Email</button>
        </form>
      )}

      {/* OTP FORM */}
      {isEmailVerified && !isOTPVerified && (
        <form onSubmit={handleOtpSubmit}>
          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />
          <button type="submit">Verify OTP</button>
        </form>
      )}

      {/* RESET PASSWORD FORM */}
      {isEmailVerified && isOTPVerified && (
        <form onSubmit={handleResetPassword}>
          <input
            type="password"
            placeholder="New password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <button type="submit" onClick={handleResetPassword}>Reset Password</button>
        </form>
      )}
    </div>
  );
};

export default EmailVerification;
