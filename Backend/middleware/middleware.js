import { getTokenFromHeader } from "../utils/authHeader.js";
import { verifyToken } from "../utils/jwtUtils.js";

// Protect routes middleware
export const protect = (req, res, next) => {
  try {
    // Get token from Authorization header
    const token = getTokenFromHeader(req);

    // Check if token exists
    if (!token) {
      return res.status(401).json({
        message: "No token provided",
      });
    }

    // Verify JWT token
    const decoded = verifyToken(token);

    // Attach decoded user data to request
    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
};
