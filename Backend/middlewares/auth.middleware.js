import { verifyToken } from "../utils/jwt.js";
import User from "../model/userPreference.model.js";
import Admin from "../model/admin.model.js";

const authenticateToken = (req, res, next) => {
  try {
    // Get the token from the Authorization header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access token is required. Please provide a Bearer token in the Authorization header."
      });
    }

    // Verify the token
    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token"
      });
    }

    // Handle admin tokens
    if (decoded.role && ['admin', 'super_admin', 'moderator'].includes(decoded.role)) {
      req.admin = {
        id: decoded.id,
        username: decoded.username,
        email: decoded.email,
        role: decoded.role
      };
      return next();
    }

    // Handle user tokens
    if (decoded.scope === "post-otp") {
      req.user = {
        mobile: decoded.mobile,
        scope: decoded.scope
      };
      return next();
    }

    return res.status(403).json({
      success: false,
      message: "Token does not have the required permissions"
    });
  } catch (error) {
    console.error("Authentication middleware error:", error);
    return res.status(401).json({
      success: false,
      message: "Token verification failed"
    });
  }
};

const authenticateTokenWithUser = async (req, res, next) => {
  try {
    // Get the token from the Authorization header
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access token is required. Please provide a Bearer token in the Authorization header."
      });
    }

    // Verify the token
    const decoded = verifyToken(token);
    if (!decoded) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token"
      });
    }

    // Check if token has the correct scope for post-OTP operations
    if (decoded.scope !== "post-otp") {
      return res.status(403).json({
        success: false,
        message: "Token does not have the required permissions"
      });
    }

    // Find user by mobile number to get user ID
    const user = await User.findOne({ mobile: decoded.mobile });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Add decoded token data and user info to request object
    req.user = {
      id: user._id,
      userId: user._id,
      mobile: decoded.mobile,
      scope: decoded.scope
    };

    next();
  } catch (error) {
    console.error("Authentication middleware error:", error);
    return res.status(401).json({
      success: false,
      message: "Token verification failed"
    });
  }
};

// Admin authentication middleware (DB-based)
const authenticateAdmin = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required"
      });
    }

    // Find admin by username or email
    const admin = await Admin.findOne({
      $or: [{ username }, { email: username }],
      isActive: true
    });

    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin credentials"
      });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid admin credentials"
      });
    }

    req.admin = {
      id: admin._id,
      username: admin.username,
      email: admin.email,
      role: admin.role
    };
    next();
  } catch (error) {
    console.error("Admin authentication error:", error);
    return res.status(500).json({
      success: false,
      message: "Admin authentication failed"
    });
  }
};

export { authenticateToken, authenticateTokenWithUser, authenticateAdmin };
