import React, { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./EmailVerify.css";

const EmailVerify = () => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const email = searchParams.get("email");

  const handleVerify = async () => {
    if (!otp) return;

    setLoading(true);
    try {
      const response = await axios.post("http://localhost:3000/api/auth/verify-email", {
        email,
        otp,
      });

      alert(response.data.message);
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Verification failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="email-verify-container">
      <div className="email-verify-card">
        <h2>Verify your email</h2>
        <p>OTP sent to <strong>{email}</strong></p>

        <input
          type="text"
          placeholder="Enter OTP"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
        />

        <button onClick={handleVerify} disabled={loading || !otp}>
          {loading ? "Verifying..." : "Submit"}
        </button>
      </div>
    </div>
  );
};

export default EmailVerify;
