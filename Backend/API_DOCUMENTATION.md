# Diet Food API Documentation

## Overview
This API provides OTP-based authentication and user registration for the Diet Food application.

## Base URL
```
http://localhost:8080/api
```

## API Endpoints

### 1. Create User and Send OTP
**Endpoint:** `POST /otp/send`

**Description:** Creates a new user with the provided mobile number and sends an OTP for verification.

**Request Body:**
```json
{
  "mobile": "9876543210"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "User created and OTP sent successfully to your mobile number",
  "user": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "mobile": "9876543210",
    "isVerified": false,
    "isProfileComplete": false
  },
  "otp": "123456"
}
```

**Response (Error):**
```json
{
  "success": false,
  "message": "Please provide a valid mobile number"
}
```

---

### 2. Verify OTP
**Endpoint:** `POST /otp/verify`

**Description:** Verifies the OTP sent to the mobile number and returns a token for registration.

**Request Body:**
```json
{
  "mobile": "9876543210",
  "otp": "123456"
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "OTP verified successfully. You can now complete your profile with name, email, and daily steps.",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "mobile": "9876543210",
    "isVerified": true,
    "isProfileComplete": false
  }
}
```

**Response (Error - Invalid OTP):**
```json
{
  "success": false,
  "message": "Invalid OTP"
}
```

**Response (Error - Expired OTP):**
```json
{
  "success": false,
  "message": "OTP has expired"
}
```

---

### 3. Complete User Profile
**Endpoint:** `POST /auth/complete-profile`

**Description:** Completes the user profile with name, email, and daily steps after OTP verification.

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john.doe@example.com",
  "dailySteps": 10000
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "User profile completed successfully",
  "user": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "mobile": "9876543210",
    "name": "John Doe",
    "email": "john.doe@example.com",
    "dailySteps": 10000,
    "isVerified": true,
    "isProfileComplete": true
  }
}
```

**Response (Error - Missing Token):**
```json
{
  "success": false,
  "message": "Access token is required. Please provide a Bearer token in the Authorization header."
}
```

**Response (Error - Invalid Token):**
```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

**Response (Error - Insufficient Permissions):**
```json
{
  "success": false,
  "message": "Token does not have the required permissions"
}
```

**Response (Error - Profile Already Completed):**
```json
{
  "success": false,
  "message": "User profile already completed"
}
```

**Response (Error - Missing Required Fields):**
```json
{
  "success": false,
  "message": "Name and email are required to complete your profile"
}
```

**Response (Error - Duplicate Email):**
```json
{
  "success": false,
  "message": "Email address is already registered with another account"
}
```

---

### 4. Save User Preferences
**Endpoint:** `POST /preferences/save`

**Description:** Saves user preferences including activity type, service type, health conditions, dietary preferences, and personal information.

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

**Request Body:**
```json
{
  "activityType": "Jogging",
  "serviceType": "Diet Plan",
  "healthConditions": ["Weight Loss", "Diabetes"],
  "dietaryPreference": "Vegetarian",
  "age": 25,
  "gender": "Female",
  "height": 165,
  "weight": 60,
  "smoking": false,
  "drinkingAlcohol": false
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "User preferences saved successfully",
  "preferences": {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d1",
    "userId": "64f8a1b2c3d4e5f6a7b8c9d0",
    "activityType": "Jogging",
    "serviceType": "Diet Plan",
    "healthConditions": ["Weight Loss", "Diabetes"],
    "dietaryPreference": "Vegetarian",
    "age": 25,
    "gender": "Female",
    "height": 165,
    "weight": 60,
    "smoking": false,
    "drinkingAlcohol": false,
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 5. Get User Preferences
**Endpoint:** `GET /preferences/`

**Description:** Retrieves the user's saved preferences.

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (Success):**
```json
{
  "success": true,
  "preferences": {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d1",
    "userId": {
      "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
      "name": "John Doe",
      "email": "john.doe@example.com",
      "mobile": "9876543210"
    },
    "activityType": "Jogging",
    "serviceType": "Diet Plan",
    "healthConditions": ["Weight Loss", "Diabetes"],
    "dietaryPreference": "Vegetarian",
    "age": 25,
    "gender": "Female",
    "height": 165,
    "weight": 60,
    "smoking": false,
    "drinkingAlcohol": false
  }
}
```

---

### 6. Update User Preferences
**Endpoint:** `PUT /preferences/update`

**Description:** Updates the user's existing preferences.

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

**Request Body:**
```json
{
  "activityType": "Yoga",
  "age": 26,
  "weight": 58
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "User preferences updated successfully",
  "preferences": {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d1",
    "userId": "64f8a1b2c3d4e5f6a7b8c9d0",
    "activityType": "Yoga",
    "serviceType": "Diet Plan",
    "healthConditions": ["Weight Loss", "Diabetes"],
    "dietaryPreference": "Vegetarian",
    "age": 26,
    "gender": "Female",
    "height": 165,
    "weight": 58,
    "smoking": false,
    "drinkingAlcohol": false
  }
}
```

---

### 7. Delete User Profile
**Endpoint:** `DELETE /auth/delete-profile`

**Description:** Permanently deletes the user profile and all associated data.

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (Success):**
```json
{
  "success": true,
  "message": "User profile and all associated data deleted successfully",
  "deletedUser": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "mobile": "9876543210",
    "name": "John Doe",
    "email": "john.doe@example.com"
  }
}
```

**Response (Error - User Not Found):**
```json
{
  "success": false,
  "message": "User not found"
}
```

---

### 8. Delete User Preferences
**Endpoint:** `DELETE /preferences/delete`

**Description:** Permanently deletes the user's preferences data.

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Response (Success):**
```json
{
  "success": true,
  "message": "User preferences deleted successfully",
  "deletedPreferences": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d1",
    "userId": "64f8a1b2c3d4e5f6a7b8c9d0",
    "activityType": "Jogging",
    "serviceType": "Diet Plan"
  }
}
```

**Response (Error - Preferences Not Found):**
```json
{
  "success": false,
  "message": "User preferences not found"
}
```

---

### 9. Update User Profile
**Endpoint:** `PUT /auth/update-profile`

**Description:** Updates the user's basic profile information (name, email, daily steps).

**Headers:**
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json
```

**Request Body:**
```json
{
  "name": "Updated Name",
  "email": "updated@example.com",
  "dailySteps": 12000
}
```

**Response (Success):**
```json
{
  "success": true,
  "message": "User profile updated successfully",
  "user": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "mobile": "9876543210",
    "name": "Updated Name",
    "email": "updated@example.com",
    "dailySteps": 12000,
    "isVerified": true,
    "isProfileComplete": true
  }
}
```

## API Flow

1. **Create User & Send OTP**: Call `/otp/send` with mobile number (creates user immediately)
2. **Verify OTP**: Call `/otp/verify` with mobile number and OTP
3. **Complete Profile**: Call `/auth/complete-profile` with Bearer token in header and user details in body
4. **Save Preferences**: Call `/preferences/save` with Bearer token and detailed preferences
5. **Update Data**: Use PUT endpoints to update profile or preferences
6. **Delete Data**: Use DELETE endpoints to remove profile or preferences

## Error Codes

- `400` - Bad Request (Invalid input, OTP verification failed)
- `401` - Unauthorized (Missing, invalid or expired token)
- `403` - Forbidden (Token lacks required permissions)
- `500` - Internal Server Error

## Field Options

### Activity Type (Field 1)
- Jogging
- Cycling
- Yoga
- Swimming

### Service Type (Field 2)
- Diet Plan
- Goal Specific
- Nutribites
- Call Monika

### Health Conditions (Field 3) - Multiple Selection
- Weight Loss
- Diabetes
- PCOS
- Pregnancy
- Muscle Building
- Viral/Flu Recovery

### Dietary Preference (Field 4)
- Vegan
- Vegetarian
- Non-Vegetarian
- Eggitarian

### Gender (Field 5)
- Male
- Female
- Other

## Notes

- User is created immediately when mobile number is provided
- OTP expires after 10 minutes
- Registration token expires after 15 minutes
- Mobile numbers must be unique
- Email addresses must be unique (required for profile completion)
- Daily steps defaults to 0 if not provided
- Profile completion is tracked with `isProfileComplete` field
- User preferences can only be saved after completing basic profile
- Health conditions are optional and can be multiple selections
- Age must be between 1-120 years
- Height must be between 50-300 cm
- Weight must be between 10-500 kg

## Testing

Run the test script to see the API in action:
```bash
node test-apis.js
```

Make sure the server is running on port 8080 before testing.
