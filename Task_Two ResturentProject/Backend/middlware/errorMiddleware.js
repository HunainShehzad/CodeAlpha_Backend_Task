const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    message: err.message || "Server Error"
  });
};

const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  try {
    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({ msg: "No token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    next();
  } catch (error) {
    return res.status(401).json({ msg: "Invalid token" });
  }
};

module.exports = protect;
module.exports = errorHandler;