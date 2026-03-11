import { z } from "zod";

// Validation schema for environment variables
const envSchema = z.object({
  VITE_API_URL: z.string().url().optional().default("http://localhost:5000"),
});

// Environment variables validation
const parseEnv = () => {
  try {
    return envSchema.parse({
      VITE_API_URL: import.meta.env.VITE_API_URL,
    });
  } catch (error) {
    console.warn("⚠️ Invalid environment variables, using default values:", error);
    return envSchema.parse({});
  }
};

export const env = parseEnv();
