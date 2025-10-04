import jwt from "jsonwebtoken";
import Admin from "../model/admin.model.js";
import { getJwtConfig } from "../utils/env.util.js";

// Legacy env-based admin credentials removed; use validateAdminCredentialsDB only

// New admin authentication using database
export const validateAdminCredentialsDB = async (username, password) => {
  try {
    const admin = await Admin.findOne({
      $or: [{ username }, { email: username }],
      isActive: true
    });

    if (!admin) {
      return { isValid: false, admin: null };
    }

    const isPasswordValid = await admin.comparePassword(password);
    if (!isPasswordValid) {
      return { isValid: false, admin: null };
    }

    // Update last login
    admin.lastLogin = new Date();
    await admin.save();

    return { isValid: true, admin };
  } catch (error) {
    console.error("Admin validation error:", error);
    return { isValid: false, admin: null };
  }
};

export const generateAdminToken = (admin) => {
  const { secret, expiresIn } = getJwtConfig();
  return jwt.sign(
    {
      role: admin.role,
      username: admin.username,
      id: admin._id,
      email: admin.email
    },
    secret,
    { expiresIn }
  );
};

// Create new admin
export const createAdmin = async (adminData) => {
  try {
    const { username, email, password, role = 'admin' } = adminData;

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({
      $or: [{ username }, { email }]
    });

    if (existingAdmin) {
      throw new Error('Admin with this username or email already exists');
    }

    const admin = new Admin({
      username,
      email,
      password,
      role
    });

    await admin.save();
    return admin;
  } catch (error) {
    throw error;
  }
};


