import User from "../model/userPreference.model.js";
import { sendOtp, verifyOtp } from "../services/otp.service.js";
import { signTempToken } from "../utils/jwt.js";

export const sendOtpToMobile = async (req, res) => {
  try {
    const { mobile } = req.body;
    // Basic mobile number validation
    if (!mobile || mobile.length < 10) {
      return res.status(400).json({
        success: false, 
        message: "Please provide a valid mobile number" 
      });
    }

    // Send OTP (also upserts/updates user with embedded OTP)
    const result = await sendOtp(mobile);
    if (!result.success) {
      return res.status(500).json({ 
        success: false, 
        message: "Failed to send OTP",
        error: result.error 
      });
    }

    res.json({ 
      success: true, 
      message: "User created and OTP sent successfully to your mobile number",
      user: {
        id: result.user._id,
        mobile: result.user.mobile,
        isVerified: result.user.isVerified,
        isProfileComplete: result.user.isProfileComplete
      },
      otp: result.otp // Remove this in production
    });
  } catch (error) {
    console.error("Send OTP error:", error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
};

export const verifyOtpAndGetToken = async (req, res) => {
  try {
    const { mobile, otp } = req.body;
    
    // Basic validation
    if (!mobile || !otp) {
      return res.status(400).json({ 
        success: false, 
        message: "Mobile number and OTP are required" 
      });
    }

    // Verify OTP (reads from embedded user.otp)
    const result = await verifyOtp(mobile, otp);
    if (!result.success) {
      return res.status(400).json({ 
        success: false, 
        message: result.message || "Invalid OTP" 
      });
    }

    // Mark user as verified and get updated user
    const user = await User.findOneAndUpdate({ mobile }, { isVerified: true }, { new: true });
    
    // Generate token for registration
    const token = signTempToken({ mobile, scope: "post-otp" }, "15m");
    
    res.json({ 
      success: true, 
      message: "OTP verified successfully. You can now complete your profile with name, email, and daily steps.",
      token,
      user: {
        id: user._id,
        mobile: user.mobile,
        isVerified: user.isVerified,
        isProfileComplete: user.isProfileComplete
      }
    });
  } catch (error) {
    console.error("Verify OTP error:", error);
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
};
