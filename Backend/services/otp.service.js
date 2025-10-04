import generateOtp from '../utils/generateOtp.js';
import User from '../model/userPreference.model.js';

export const sendOtp = async (mobile) => {
    try {
        const otp = '123456'; // generateOtp();

        // Check if user exists
        let user = await User.findOne({ mobile });

        if (!user) {
            // Create a new user record on first-time number entry
            user = await User.create({
                mobile,
                isVerified: false,
                isProfileComplete: false,
                otp: { code: otp, createdAt: new Date() }
            });
            console.log(`New user created for mobile ${mobile}. OTP ${otp} set.`);
            return { success: true, otp, user, isNewUser: true };
        }

        // Update OTP for existing user
        user.otp = { code: otp, createdAt: new Date() };
        await user.save();
        console.log(`Existing user ${mobile}. OTP ${otp} updated.`);
        return { success: true, otp, user, isNewUser: false };
    } catch (error) {
        console.error('Error in sendOtp:', error);
        return { success: false, error: error.message };
    }
};

export const verifyOtp = async (mobile, otp) => {
    try {
        const user = await User.findOne({ mobile });
        if (!user || !user.otp || !user.otp.code) {
            return { success: false, message: 'Invalid OTP' };
        }

        // Check code
        if (String(user.otp.code) !== String(otp)) {
            return { success: false, message: 'Invalid OTP' };
        }

        // Check expiry (10 minutes)
        const now = new Date();
        const createdAt = user.otp.createdAt ? new Date(user.otp.createdAt) : null;
        if (!createdAt) {
            return { success: false, message: 'Invalid OTP' };
        }
        const otpAgeSeconds = (now - createdAt) / 1000;
        if (otpAgeSeconds > 600) {
            return { success: false, message: 'OTP has expired' };
        }

        // Clear OTP on success
        user.otp = null;
        await user.save();

        return { success: true, message: 'OTP verified successfully', user };
    } catch (error) {
        console.error('Error in verifyOtp:', error);
        return { success: false, error: error.message };
    }
};
