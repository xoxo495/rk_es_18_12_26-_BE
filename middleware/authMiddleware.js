const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next) {
  const authHeader = req.header.authorization || "";
  const [type, token] = authHeader.split(" ");

  if (type != "Bearer" || !token) {
    req.status(401).json({
      message: "Token tidak di temukan!!!",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.sub, email: decoded.email };
    return next;
  } catch (error) {
    return res.status(401).json({
      message: "Token tidak valid atau kadaluarsa.",
    });
  }
}

module.exports = authMiddleware;
