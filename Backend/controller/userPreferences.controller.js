import User from "../model/userPreference.model.js";

export const saveUserPreferences = async (req, res) => {
  try {
    const {
      activityType,
      serviceType,
      healthConditions,
      dietaryPreference,
      age,
      gender,
      mindMatters,
      height,
      weight,
      smoking,
      drinkingAlcohol
    } = req.body;

    // Get user ID from authenticated request (set by middleware)
    const userId = req.user.userId || req.user.id;

    // Validate required fields (only these are required)
    const requiredFields = {
      activityType: 'Activity type is required',
      serviceType: 'Service type is required',
      dietaryPreference: 'Dietary preference is required'
    };

    // for (const [field, message] of Object.entries(requiredFields)) {
    //   if (!req.body[field]) {
    //     return res.status(422).json({
    //       success: false,
    //       message: message
    //     });
    //   }
    // }

    // Validate activity type
    const validActivityTypes = ['Jogging', 'Cycling', 'Yoga', 'Swimming'];
    // if (!validActivityTypes.includes(activityType)) {
    //   return res.status(422).json({
    //     success: false,
    //     message: 'Invalid activity type. Must be one of: Jogging, Cycling, Yoga, Swimming'
    //   });
    // }

    // Validate service type
    const validServiceTypes = ['Diet Plan', 'Goal Specific', 'Nutribites', 'Call Monika'];
    // if (!validServiceTypes.includes(serviceType)) {
    //   return res.status(422).json({
    //     success: false,
    //     message: 'Invalid service type. Must be one of: Diet Plan, Goal Specific, Nutribites, Call Monika'
    //   });
    // }

    // Validate dietary preference
    const validDietaryPreferences = ['Vegan', 'Vegetarian', 'Non-Vegetarian', 'Eggitarian'];
    // if (!validDietaryPreferences.includes(dietaryPreference)) {
    //   return res.status(422).json({
    //     success: false,
    //     message: 'Invalid dietary preference. Must be one of: Vegan, Vegetarian, Non-Vegetarian, Eggitarian'
    //   });
    // }

    // Validate gender only if provided
    const validGenders = ['Male', 'Female', 'Other'];
    if (gender !== undefined && !validGenders.includes(gender)) {
      return res.status(422).json({
        success: false,
        message: 'Invalid gender. Must be one of: Male, Female, Other'
      });
    }
    const validMindMatters = ['Energetic & Focused', 'Tired & Sluggish', 'Stressed or Anxious', 'Moody or Irritable', 'Calm & Balanced'];
    if (mindMatters !== undefined && !validMindMatters.includes(mindMatters)) {
      return res.status(422).json({
        success: false,
        message: 'Invalid MindMatters. Must be one of:Energetic & Focused, Tired & Sluggish, Stressed or Anxious, Moody or Irritable, Calm & Balanced'
      });
    }

    // Validate health conditions if provided
    if (healthConditions && Array.isArray(healthConditions)) {
      const validHealthConditions = ['Weight Loss', 'Diabetes', 'PCOS', 'Pregnancy', 'Muscle Building', 'Viral/Flu Recovery'];
      const invalidConditions = healthConditions.filter(condition => !validHealthConditions.includes(condition));

      if (invalidConditions.length > 0) {
        return res.status(422).json({
          success: false,
          message: `Invalid health conditions: ${invalidConditions.join(', ')}. Valid options are: ${validHealthConditions.join(', ')}`
        });
      }
    }

    // Validate age only if provided
    if (age !== undefined && (age < 1 || age > 120)) {
      return res.status(422).json({
        success: false,
        message: 'Age must be between 1 and 120 years'
      });
    }

    // Validate height (assuming cm) only if provided
    if (height !== undefined && (height < 50 || height > 300)) {
      return res.status(422).json({
        success: false,
        message: 'Height must be between 50cm and 300cm'
      });
    }

    // Validate weight (assuming kg) only if provided
    if (weight !== undefined && (weight < 10 || weight > 500)) {
      return res.status(422).json({
        success: false,
        message: 'Weight must be between 10kg and 500kg'
      });
    }

    // Check if user exists
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // // If preferences already present, block creation (suggest update)
    // if (user.preferences) {
    //   return res.status(409).json({
    //     success: false,
    //     message: 'User preferences already exist.'
    //   });
    // }

    // Save embedded preferences and mark profile complete
    user.preferences = {
      activityType,
      serviceType,
      healthConditions: healthConditions || [],
      dietaryPreference,
      age,
      gender,
      mindMatters,
      height,
      weight,
      smoking: smoking || false,
      drinkingAlcohol: drinkingAlcohol || false
    };
    user.isProfileComplete = true;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Profile completed. Preferences saved successfully',
      preferences: user.preferences,
      user: {
        id: user._id,
        mobile: user.mobile,
        isVerified: user.isVerified,
        isProfileComplete: user.isProfileComplete
      }
    });

  } catch (error) {
    console.error('Save preferences error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

export const getUserPreferences = async (req, res) => {
  try {
    const userId = req.user?.userId || req.user?.id;

    if (!userId) {
      return res.status(401).json({   // Unauthorized (no user from token/session)
        success: false,
        message: "Unauthorized: user ID missing"
      });
    }

    const user = await User.findById(userId).select("mobile name email preferences");

    if (!user || !user.preferences) {
      return res.status(404).json({   // Not Found
        success: false,
        message: "User preferences not found"
      });
    }

    res.status(200).json({   // OK
      success: true,
      preferences: user.preferences,
      user: { name: user.name, email: user.email, mobile: user.mobile }
    });

  } catch (error) {
    console.error("Get preferences error:", error);
    res.status(500).json({   // Internal Server Error
      success: false,
      error: error.message
    });
  }
};

export const updateUserPreferences = async (req, res) => {
  try {
    const userId = req.user?.userId || req.user?.id;

    if (!userId) {
      return res.status(401).json({   // Unauthorized
        success: false,
        message: "Unauthorized: user ID missing"
      });
    }

    const user = await User.findById(userId);
    if (!user || !user.preferences) {
      return res.status(404).json({   // Not Found
        success: false,
        message: "User preferences not found"
      });
    }

    // Merge updates into embedded preferences
    const allowedFields = [
      'activityType', 'serviceType', 'healthConditions', 'dietaryPreference', 'age', 'gender', "mindMatters", 'height', 'weight', 'smoking', 'drinkingAlcohol'
    ];
    for (const key of Object.keys(req.body)) {
      if (allowedFields.includes(key)) {
        user.preferences[key] = req.body[key];
      }
    }

    await user.save();

    res.status(200).json({   // OK
      success: true,
      message: "User preferences updated successfully",
      preferences: user.preferences
    });

  } catch (error) {
    console.error("Update preferences error:", error);

    // Handle mongoose validation errors (bad data)
    if (error.name === "ValidationError") {
      return res.status(422).json({   // Unprocessable Entity
        success: false,
        message: "Invalid data provided",
        error: error.message
      });
    }

    res.status(500).json({   // Internal Server Error
      success: false,
      error: error.message
    });
  }
};

export const deleteUserPreferences = async (req, res) => {
  try {
    const userId = req.user.userId || req.user.id;

    const user = await User.findById(userId);
    if (!user || !user.preferences) {
      return res.status(404).json({
        success: false,
        message: 'User preferences not found'
      });
    }

    user.preferences = null;
    user.isProfileComplete = false;
    await user.save();

    res.json({
      success: true,
      message: 'User preferences deleted successfully'
    });

  } catch (error) {
    console.error('Delete preferences error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
