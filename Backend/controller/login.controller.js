import {
  validateAdminCredentialsDB,
  generateAdminToken,
  createAdmin
} from "../services/auth.service.js";
import bcrypt from "bcryptjs";
import Admin from "../model/admin.model.js";

export const adminLogin = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Validate input
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: "Username and password are required"
      });
    }

    // Validate against database
    const { isValid, admin } = await validateAdminCredentialsDB(username, password);

    if (isValid && admin) {
      // Generate JWT token with admin data
      const token = generateAdminToken(admin);

      return res.json({
        success: true,
        message: "Admin login successful",
        data: {
          token,
          user: {
            id: admin._id,
            username: admin.username,
            email: admin.email,
            role: admin.role,
            isActive: admin.isActive,
            lastLogin: admin.lastLogin
          }
        }
      });
    }

    return res.status(401).json({
      success: false,
      message: "Invalid username or password"
    });

  } catch (error) {
    console.error("Admin login error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message
    });
  }
};

export const adminLogout = async (req, res) => {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(400).json({
        success: false,
        message: "Authorization token is required"
      });
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix

    // In a real application, you would:
    // 1. Add the token to a blacklist/revocation list
    // 2. Store it in Redis or database for token invalidation
    // 3. Check against blacklist on subsequent requests

    // For now, we'll just log the logout and return success
    console.log(`Admin logout successful for token: ${token.substring(0, 10)}...`);

    res.json({
      success: true,
      message: "Admin logout successful",
      data: {
        loggedOut: true,
        timestamp: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error("Admin logout error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message
    });
  }
};

// Admin Registration with Auto-Login
export const adminRegister = async (req, res) => {
  try {
    const { username, email, password, role = 'admin' } = req.body;

    // Validate input
    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Username, email, and password are required"
      });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid email address"
      });
    }

    // Validate password strength
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long"
      });
    }

    // Validate username
    if (username.length < 3) {
      return res.status(400).json({
        success: false,
        message: "Username must be at least 3 characters long"
      });
    }

    const adminData = {
      username,
      email,
      password,
      role
    };

    // Create new admin
    const newAdmin = await createAdmin(adminData);

    // Generate JWT token for auto-login
    const token = generateAdminToken(newAdmin);

    res.status(201).json({
      success: true,
      message: "Admin registered and logged in successfully",
      data: {
        token,
        user: {
          id: newAdmin._id,
          username: newAdmin.username,
          email: newAdmin.email,
          role: newAdmin.role,
          isActive: newAdmin.isActive,
          createdAt: newAdmin.createdAt
        }
      }
    });

  } catch (error) {
    console.error("Admin registration error:", error);

    if (error.message.includes('already exists')) {
      return res.status(409).json({
        success: false,
        message: error.message
      });
    }

    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message
    });
  }
};

export const updateAdminPassword = async (req, res) => {
  try {
    const { username, oldPassword, newPassword } = req.body;

    // 1. Validate input
    if (!username || !oldPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Username, old password, and new password are required"
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 6 characters long"
      });
    }

    // 2. Find admin by username
    const admin = await Admin.findOne({ username: username.trim() });
    if (!admin) {
      return res.status(404).json({
        success: false,
        message: `Admin not found with this username: ${username}`
      });
    }

    // 4. Hash new password and save
    admin.password = await bcrypt.hash(newPassword, 10);
    console.log("Admin after save:", admin.password);
    await Admin.updateOne({ username: username.trim() }, { password: admin.password });
    // await admin.save();

    // 5. Respond success
    res.json({
      success: true,
      message: "Password updated successfully",
      data: {
        id: admin._id,
        username: admin.username,
        email: admin.email,
        updatedAt: new Date().toISOString()
      }
    });

  } catch (error) {
    console.error("Update password error:", error);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message
    });
  }
};
