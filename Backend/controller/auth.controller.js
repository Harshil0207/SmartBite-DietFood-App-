import User from "../model/userPreference.model.js";

export const completeUserProfile = async (req, res) => {
  try {
    const { name, email, dailySteps } = req.body;

    // Get mobile number from authenticated request (set by middleware)
    const mobile = req.user.mobile;

    // Check if user exists and is verified
    const user = await User.findOne({ mobile, isVerified: true });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Mobile number not verified. Please verify your OTP first."
      });
    }

    // Check if user already has complete profile
    if (user.isProfileComplete) {
      return res.status(400).json({
        success: false,
        message: "User profile already completed"
      });
    }

    // Validate required fields
    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Name are required to complete your profile"
      });
    }

    // Update user with provided details
    user.name = name;
    user.email = email;
    user.dailySteps = dailySteps || 0;
    user.isProfileComplete = true;
    await user.save();

    res.json({
      success: true,
      message: "User profile completed successfully",
      user: {
        id: user._id,
        mobile: user.mobile,
        name: user.name,
        email: user.email,
        dailySteps: user.dailySteps,
        isVerified: user.isVerified,
        isProfileComplete: user.isProfileComplete
      }
    });
  } catch (error) {
    console.error("Profile completion error:", error);

    // Handle duplicate email error
    if (error.code === 11000 && error.keyPattern?.email) {
      return res.status(400).json({
        success: false,
        message: "Email address is already registered with another account"
      });
    }

    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const updateUserProfile = async (req, res) => {
  try {
    const { name, email, dailySteps } = req.body;

    // Get mobile number from authenticated request (set by middleware)
    const mobile = req.user.mobile;

    // Check if user exists and is verified
    const user = await User.findOne({ mobile, isVerified: true });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Mobile number not verified. Please verify your OTP first."
      });
    }

    // Update only provided fields
    if (name) user.name = name;
    if (email) user.email = email;
    if (dailySteps !== undefined) user.dailySteps = dailySteps;

    await user.save();

    res.json({
      success: true,
      message: "User profile updated successfully",
      user: {
        id: user._id,
        mobile: user.mobile,
        name: user.name,
        email: user.email,
        dailySteps: user.dailySteps,
        isVerified: user.isVerified,
        isProfileComplete: user.isProfileComplete
      }
    });
  } catch (error) {
    console.error("Profile update error:", error);

    // Handle duplicate email error
    if (error.code === 11000 && error.keyPattern?.email) {
      return res.status(400).json({
        success: false,
        message: "Email address is already registered with another account"
      });
    }

    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const getUserProfile = async (req, res) => {
  try {
    // Get mobile number from authenticated request (set by middleware)
    const mobile = req.user.mobile;

    // Find user
    const user = await User.findOne({ mobile, isVerified: true });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.json({
      success: true,
      message: "User profile retrieved successfully",
      user: {
        id: user._id,
        mobile: user.mobile,
        name: user.name,
        email: user.email,
        dailySteps: user.dailySteps,
        isVerified: user.isVerified,
        isProfileComplete: user.isProfileComplete,
        preferences: user.preferences,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }
    });
  } catch (error) {
    console.error("Get profile error:", error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    // Find user by ID
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    res.json({
      success: true,
      message: "User retrieved successfully",
      user: {
        id: user._id,
        mobile: user.mobile,
        name: user.name,
        email: user.email,
        dailySteps: user.dailySteps,
        isVerified: user.isVerified,
        isProfileComplete: user.isProfileComplete,
        preferences: user.preferences,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt
      }
    });
  } catch (error) {
    console.error("Get user by ID error:", error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '' } = req.query;
    const skip = (page - 1) * limit;

    // Build search query
    const searchQuery = search ? {
      $or: [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { mobile: { $regex: search, $options: 'i' } }
      ]
    } : {};

    // Get users with pagination
    const users = await User.find(searchQuery)
      .select('-otp') // Exclude OTP data
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // Get total count for pagination
    const total = await User.countDocuments(searchQuery);

    res.json({
      success: true,
      message: "Users retrieved successfully",
      data: {
        users,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / limit),
          totalUsers: total,
          hasNext: page < Math.ceil(total / limit),
          hasPrev: page > 1
        }
      }
    });
  } catch (error) {
    console.error("Get all users error:", error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const deleteUserProfile = async (req, res) => {
  try {
    // Get mobile number from authenticated request (set by middleware)
    const mobile = req.user.mobile;

    // Find user
    const user = await User.findOne({ mobile, isVerified: true });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Delete user and all associated data
    await User.findByIdAndDelete(user._id);

    res.json({
      success: true,
      message: "User profile and all associated data deleted successfully",
      deletedUser: {
        id: user._id,
        mobile: user.mobile,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error("Delete profile error:", error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const deleteUserById = async (req, res) => {
  try {
    const { id } = req.params;

    // Find user by ID
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    // Delete user and all associated data
    await User.findByIdAndDelete(id);

    res.json({
      success: true,
      message: "User deleted successfully",
      deletedUser: {
        id: user._id,
        mobile: user.mobile,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error("Delete user by ID error:", error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
