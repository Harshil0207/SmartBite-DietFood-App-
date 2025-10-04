# How to Update Data - Complete Guide

## 🔄 **Update Methods Available:**

### **1. Update User Basic Profile**
**Endpoint:** `PUT /api/auth/update-profile`

**Purpose:** Update name, email, and daily steps

**Example:**
```bash
curl -X PUT http://localhost:8080/api/auth/update-profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Name",
    "email": "newemail@example.com",
    "dailySteps": 15000
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "User profile updated successfully",
  "user": {
    "id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "mobile": "9876543210",
    "name": "Updated Name",
    "email": "newemail@example.com",
    "dailySteps": 15000,
    "isVerified": true,
    "isProfileComplete": true
  }
}
```

---

### **2. Update User Preferences (Partial)**
**Endpoint:** `PUT /api/preferences/update`

**Purpose:** Update any preference fields

**Example - Update Activity and Age:**
```bash
curl -X PUT http://localhost:8080/api/preferences/update \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "activityType": "Yoga",
    "age": 26
  }'
```

**Example - Update Health Conditions:**
```bash
curl -X PUT http://localhost:8080/api/preferences/update \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "healthConditions": ["Weight Loss", "PCOS", "Diabetes"]
  }'
```

**Example - Update Physical Measurements:**
```bash
curl -X PUT http://localhost:8080/api/preferences/update \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "height": 170,
    "weight": 65,
    "smoking": true
  }'
```

---

### **3. Complete Update Example (JavaScript/Node.js)**

```javascript
const axios = require('axios');

const BASE_URL = 'http://localhost:8080/api';
const TOKEN = 'your-jwt-token-here';

async function updateUserData() {
  try {
    // Update basic profile
    console.log('Updating basic profile...');
    const profileUpdate = await axios.put(`${BASE_URL}/auth/update-profile`, {
      name: 'John Updated',
      email: 'john.updated@example.com',
      dailySteps: 12000
    }, {
      headers: {
        'Authorization': `Bearer ${TOKEN}`,
        'Content-Type': 'application/json'
      }
    });
    console.log('Profile updated:', profileUpdate.data);

    // Update preferences
    console.log('Updating preferences...');
    const preferencesUpdate = await axios.put(`${BASE_URL}/preferences/update`, {
      activityType: 'Cycling',
      serviceType: 'Goal Specific',
      healthConditions: ['Weight Loss', 'Muscle Building'],
      dietaryPreference: 'Non-Vegetarian',
      age: 28,
      gender: 'Male',
      height: 175,
      weight: 70,
      smoking: false,
      drinkingAlcohol: true
    }, {
      headers: {
        'Authorization': `Bearer ${TOKEN}`,
        'Content-Type': 'application/json'
      }
    });
    console.log('Preferences updated:', preferencesUpdate.data);

  } catch (error) {
    console.error('Update error:', error.response?.data || error.message);
  }
}

updateUserData();
```

---

### **4. Update Using Postman**

**Step 1: Set Headers**
```
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

**Step 2: Update Basic Profile**
- Method: `PUT`
- URL: `http://localhost:8080/api/auth/update-profile`
- Body (JSON):
```json
{
  "name": "New Name",
  "dailySteps": 10000
}
```

**Step 3: Update Preferences**
- Method: `PUT`
- URL: `http://localhost:8080/api/preferences/update`
- Body (JSON):
```json
{
  "activityType": "Swimming",
  "age": 30,
  "weight": 68
}
```

---

### **5. Update Using Fetch (Frontend)**

```javascript
// Update basic profile
async function updateProfile(token, data) {
  const response = await fetch('http://localhost:8080/api/auth/update-profile', {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });
  
  return await response.json();
}

// Update preferences
async function updatePreferences(token, data) {
  const response = await fetch('http://localhost:8080/api/preferences/update', {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });
  
  return await response.json();
}

// Usage
const token = 'your-jwt-token';

// Update profile
updateProfile(token, {
  name: 'Updated Name',
  dailySteps: 15000
}).then(result => console.log(result));

// Update preferences
updatePreferences(token, {
  activityType: 'Yoga',
  age: 25
}).then(result => console.log(result));
```

---

## 📋 **Update Rules:**

1. **Partial Updates:** You can update any field individually or in groups
2. **Validation:** All validation rules apply (age 1-120, height 50-300cm, etc.)
3. **Authentication:** Bearer token required for all updates
4. **Error Handling:** Check response for success/error messages
5. **Unique Constraints:** Email must be unique across all users

---

## 🗑️ **Delete Operations:**

### **1. Delete User Profile (Complete Account Deletion)**
**Endpoint:** `DELETE /api/auth/delete-profile`

**Purpose:** Permanently deletes the entire user account and all associated data

**Example:**
```bash
curl -X DELETE http://localhost:8080/api/auth/delete-profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Response:**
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

### **2. Delete User Preferences Only**
**Endpoint:** `DELETE /api/preferences/delete`

**Purpose:** Deletes only the user preferences, keeps the basic profile

**Example:**
```bash
curl -X DELETE http://localhost:8080/api/preferences/delete \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Response:**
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

### **3. Complete Delete Example (JavaScript)**

```javascript
const axios = require('axios');

const BASE_URL = 'http://localhost:8080/api';
const TOKEN = 'your-jwt-token-here';

async function deleteUserData() {
  try {
    // Delete preferences only
    console.log('Deleting user preferences...');
    const deletePreferences = await axios.delete(`${BASE_URL}/preferences/delete`, {
      headers: {
        'Authorization': `Bearer ${TOKEN}`
      }
    });
    console.log('Preferences deleted:', deletePreferences.data);

    // Delete entire user profile
    console.log('Deleting user profile...');
    const deleteProfile = await axios.delete(`${BASE_URL}/auth/delete-profile`, {
      headers: {
        'Authorization': `Bearer ${TOKEN}`
      }
    });
    console.log('Profile deleted:', deleteProfile.data);

  } catch (error) {
    console.error('Delete error:', error.response?.data || error.message);
  }
}

deleteUserData();
```

### **4. Delete Using Postman**

**Delete Preferences:**
- Method: `DELETE`
- URL: `http://localhost:8080/api/preferences/delete`
- Headers: `Authorization: Bearer YOUR_JWT_TOKEN`

**Delete Profile:**
- Method: `DELETE`
- URL: `http://localhost:8080/api/auth/delete-profile`
- Headers: `Authorization: Bearer YOUR_JWT_TOKEN`

### **5. Delete Using Fetch (Frontend)**

```javascript
// Delete preferences
async function deletePreferences(token) {
  const response = await fetch('http://localhost:8080/api/preferences/delete', {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  return await response.json();
}

// Delete entire profile
async function deleteProfile(token) {
  const response = await fetch('http://localhost:8080/api/auth/delete-profile', {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  return await response.json();
}

// Usage
const token = 'your-jwt-token';

// Delete preferences only
deletePreferences(token).then(result => console.log(result));

// Delete entire profile
deleteProfile(token).then(result => console.log(result));
```

---

## ⚠️ **Important Notes:**

### **Update Operations:**
- Updates are **partial** - only provided fields are updated
- Empty arrays `[]` will clear health conditions
- Boolean fields can be updated to `true` or `false`
- All validation rules apply during updates
- Check the response for confirmation of changes

### **Delete Operations:**
- **Profile Deletion**: Permanently removes entire user account and all data
- **Preferences Deletion**: Only removes preferences, keeps basic profile
- **Irreversible**: Delete operations cannot be undone
- **Authentication Required**: Bearer token needed for all delete operations
- **Cascade Effect**: Deleting profile removes all associated data
