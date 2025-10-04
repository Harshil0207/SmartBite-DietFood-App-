import mongoose from 'mongoose'

// Embedded subdocument for OTP
const embeddedOtpSchema = new mongoose.Schema({
  code: { type: String },
  createdAt: { type: Date }
}, { _id: false })

// Embedded subdocument for User Preferences
const embeddedPreferencesSchema = new mongoose.Schema({
  activityType: {
    type: String,
    enum: ['Jogging', 'Cycling', 'Yoga', 'Swimming'], required: false
  },
  serviceType: {
    type: String,
    enum: ['Diet Plan', 'Goal Specific', 'Nutribites', 'Call Monika'], required: false
  },
  healthConditions: [{
    type: String,
    enum: ['Weight Loss', 'Diabetes', 'PCOS', 'Pregnancy', 'Muscle Building', 'Viral/Flu Recovery'], required: false
  }],
  dietaryPreference: {
    type: String,
    enum: ['Vegan', 'Vegetarian', 'Non-Vegetarian', 'Eggitarian'], required: false
  },
  age: { type: Number, min: 1, max: 120, required: false },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: false },
  mindMatters: { type: String, enum: ['Energetic & Focused', 'Tired & Sluggish', 'Stressed or Anxious', 'Moody or Irritable', 'Calm & Balanced'], required: false },
  height: { type: Number, min: 50, max: 300, required: false },
  weight: { type: Number, min: 10, max: 500, required: false },
  smoking: { type: Boolean, default: false, required: false },
  drinkingAlcohol: { type: Boolean, default: false, required: false }
}, { _id: false })

const userSchema = new mongoose.Schema({
  mobile: { type: String, unique: true, required: true },
  name: { type: String, required: false },
  email: { type: String, unique: true, sparse: true, required: false },
  dailySteps: { type: Number, default: 0 },
  // OTP and Preferences are embedded to unify models
  otp: { type: embeddedOtpSchema, default: null },
  preferences: { type: embeddedPreferencesSchema, default: null },
  isVerified: { type: Boolean, default: false },
  isProfileComplete: { type: Boolean, default: false }
}, { timestamps: true })

export default mongoose.model('User', userSchema)
