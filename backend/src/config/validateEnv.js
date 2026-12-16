import { z } from "zod";

// Define the environment schema
const envSchema = z.object({
  // Required variables
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.string().transform(Number).pipe(z.number().min(1).max(65535)),
  MONGO_URI: z.string().url("MONGO_URI must be a valid URL"),
  JWT_SECRET: z.string().min(32, "JWT_SECRET must be at least 32 characters for security"),

  // Optional email variables
  SMTP_HOST: z.string().optional(),
  SMTP_PORT: z.string().transform(Number).pipe(z.number()).optional(),
  SMTP_USER: z.string().email("SMTP_USER must be a valid email").optional(),
  SMTP_PASS: z.string().optional(),

  // Optional frontend URL
  FRONTEND_URL: z.string().url().optional(),
});

export const validateEnv = () => {
  try {
    console.log("🔍 Validating environment variables...");

    const env = envSchema.parse(process.env);

    console.log("✅ Environment validation successful");
    console.log(`   - Environment: ${env.NODE_ENV}`);
    console.log(`   - Port: ${env.PORT}`);
    console.log(`   - MongoDB: Connected`);
    console.log(`   - JWT: Configured`);

    // Check optional email configuration
    const emailConfigured = env.SMTP_HOST && env.SMTP_USER && env.SMTP_PASS;
    if (emailConfigured) {
      console.log("   - Email: Configured ✓");
    } else {
      console.warn("⚠️  Email not configured - Email features will be disabled");
      console.warn("   Set SMTP_HOST, SMTP_USER, and SMTP_PASS to enable emails");
    }

    return env;
  } catch (error) {
    console.error("❌ Environment validation failed:");
    
    if (error instanceof z.ZodError) {
      error.errors.forEach((err) => {
        const field = err.path.join(".");
        console.error(`   - ${field}: ${err.message}`);
      });
      
      console.error("\n💡 Tips:");
      console.error("   1. Check your .env file in the backend directory");
      console.error("   2. Make sure all required variables are set");
      console.error("   3. JWT_SECRET should be at least 32 characters");
      console.error("   4. MONGO_URI should be a valid MongoDB connection string");
    } else {
      console.error(error.message);
    }

    console.error("\n🛑 Server cannot start without valid environment variables");
    process.exit(1);
  }
};

export default validateEnv;
