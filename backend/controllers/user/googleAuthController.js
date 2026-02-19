const jwt = require("jsonwebtoken");
const { OAuth2Client } = require('google-auth-library');
const db = require("../../models");

const googleClient = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

// Google OAuth2 Callback Handler - Verifies Google token properly
exports.googleOAuth2Callback = async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) {
      console.log("❌ No token in request");
      return res.status(400).json({
        success: false,
        message: "Token is required"
      });
    }

    console.log("📥 Token received from frontend");

    // Verify Google ID token using google-auth-library
    let userData = null;

    try {
      const ticket = await googleClient.verifyIdToken({
        idToken: token,
        audience: process.env.GOOGLE_CLIENT_ID
      });

      const payload = ticket.getPayload();

      if (!payload) {
        console.log("❌ Failed to get payload from token");
        return res.status(401).json({
          success: false,
          message: "Invalid token"
        });
      }

      console.log("✅ Token verified:", payload.email);

      userData = {
        email: payload.email || "unknown",
        name: payload.name || "User",
        picture: payload.picture || null,
        googleId: payload.sub || "unknown"
      };

    } catch (verifyErr) {
      console.error("❌ Token verification error:", verifyErr.message);
      return res.status(401).json({
        success: false,
        message: "Invalid or expired Google token"
      });
    }

    // Look up or create user in database
    let dbUser = await db.User.findOne({
      where: { email: userData.email }
    });

    if (!dbUser) {
      // Create new user if doesn't exist
      dbUser = await db.User.create({
        email: userData.email,
        name: userData.name,
        profileImage: userData.picture
      });
      console.log("✅ New user created:", dbUser.id);
    } else {
      console.log("✅ User found in database:", dbUser.id);
    }

    // Generate app JWT token
    const appToken = jwt.sign(
      {
        id: dbUser.id,
        email: userData.email,
        googleId: userData.googleId,
        name: userData.name
      },
      process.env.JWT_SECRET || "meetoxx_secret_key_2025",
      { expiresIn: "30d" }
    );

    console.log("✅ Login successful for:", userData.email, "User ID:", dbUser.id);

    res.json({
      success: true,
      message: "Google login successful",
      user: {
        id: dbUser.id,
        email: userData.email,
        name: userData.name,
        picture: userData.picture,
        googleId: userData.googleId
      },
      token: appToken
    });

  } catch (err) {
    console.error("❌ OAuth Error:", err.message);
    res.status(500).json({
      success: false,
      message: "Authentication failed: " + err.message
    });
  }
};
