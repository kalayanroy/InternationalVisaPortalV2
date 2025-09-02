import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { storage } from "./storage";
import { generateToken } from "./auth";
import bcrypt from "bcryptjs";

// Environment variables for Google OAuth
const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const GOOGLE_CALLBACK_URL =
  process.env.GOOGLE_CALLBACK_URL ||
  "https://b084d352-4c97-4f93-83ee-1adebe65e5d5-00-41gdv1vzw4cj.janeway.replit.dev/api/auth/google/callback";
//"https://dtrconsultation.com/api/auth/google/callback";

if (!GOOGLE_CLIENT_ID || !GOOGLE_CLIENT_SECRET) {
  console.warn(
    "Google OAuth credentials not found. Google authentication will not be available.",
  );
}

// Serialize user for session
passport.serializeUser((user: any, done) => {
  done(null, user.id);
});

// Deserialize user from session
passport.deserializeUser(async (id: number, done) => {
  try {
    const user = await storage.getUserById(id);
    done(null, user);
  } catch (error) {
    done(error, null);
  }
});

// Google OAuth Strategy
if (GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET) {
  passport.use(
    new GoogleStrategy(
      {
        clientID: GOOGLE_CLIENT_ID,
        clientSecret: GOOGLE_CLIENT_SECRET,
        callbackURL: GOOGLE_CALLBACK_URL,
      },
      async (accessToken, refreshToken, profile, done) => {
        try {
          // Check if user already exists with this Google ID
          let user = await storage.getUserByGoogleId(profile.id);

          if (user) {
            // User exists, return user
            return done(null, user);
          }

          // Check if user exists with same email
          const email = profile.emails?.[0]?.value;
          if (email) {
            user = await storage.getUserByEmail(email);

            if (user) {
              // Link Google account to existing user
              await storage.updateUserGoogleId(user.id, profile.id);
              return done(null, user);
            }
          }

          // Create new user
          const newUser = await storage.createUser({
            username:
              profile.displayName ||
              profile.emails?.[0]?.value?.split("@")[0] ||
              `google_${profile.id}`,
            email: email || "",
            firstName: profile.name?.givenName || "",
            lastName: profile.name?.familyName || "",
            password: await bcrypt.hash(Math.random().toString(36), 10), // Random password
            profileImageUrl: profile.photos?.[0]?.value,
            googleId: profile.id,
            role: "user",
            isActive: true,
          });

          return done(null, newUser);
        } catch (error) {
          console.error("Google OAuth error:", error);
          return done(error, null);
        }
      },
    ),
  );
}

export default passport;
