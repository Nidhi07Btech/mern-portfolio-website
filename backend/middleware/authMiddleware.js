const jwt = require("jsonwebtoken");

const SECRET = "portfolio_secret_key";

const authMiddleware = (req, res, next) => {
  try {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        error: "Access denied. No token provided."
      });
    }

    // support both "Bearer token" and "token"
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    const decoded = jwt.verify(token, SECRET);

    req.user = decoded;

    next();

  } catch (error) {
    return res.status(401).json({
      error: "Invalid token"
    });
  }
};

module.exports = authMiddleware;