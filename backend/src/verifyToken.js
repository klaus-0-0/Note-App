const jwt = require("jsonwebtoken")

const authMiddleware = (req, res, next) => {
    let token = req.headers.authorization; // Change const to let
    
    if (!token) {
        return res.status(401).json({ message: "No token found" }); // Changed to 401
    }
    
    console.log("Received token:", token);
    
    // Remove "Bearer " prefix if present
    if (token.startsWith('Bearer ')) {
        token = token.slice(7);
    }
    
    // Remove quotes if they exist
    if (token.startsWith('"') && token.endsWith('"')) {
        token = token.slice(1, -1);
    }
    
    console.log("Cleaned token:", token);
    
    try {
        // FIX: Use jwt.verify instead of jwt.decode, and fix the environment variable name
        const decoded = jwt.verify(token, process.env.TOKEN); // Changed to TOKEN (uppercase)
        req.userId = decoded.userId; // Make sure this matches your token payload
        console.log("Decoded token:", decoded);
        next();
    } catch (err) {
        console.error("Token verification error:", err);
        return res.status(403).json({ message: "Invalid or expired token" });
    }
}

module.exports = authMiddleware;