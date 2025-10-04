import dotenv from "dotenv";

dotenv.config({ path: `.env.${process.env.NODE_ENV}` });

export const getRequiredEnv = (key, fallback) => {
  const value = process.env[key] ?? fallback;
  if (value === undefined || value === null || value === "") {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

// Admin credentials must be validated against the database; no env-based admin credentials

export const getJwtConfig = () => {
  return {
    secret: getRequiredEnv("JWT_SECRET"),
    expiresIn: process.env.JWT_EXPIRES_IN || "1d",
  };
};


