const jwt = require("jsonwebtoken");
const CustomApiError = require("../errors/bad-request");

const authenticationMiddleware = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new CustomApiError("Please provide the credentials");
  }

  const token = authHeader.split(" ")[1];

  // verify and decode (use verify to check signature)
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const { id, username } = decoded;
    req.user = { id, username };
    next();
  } catch (error) {
    throw new CustomApiError("Not authorized");
  }
};

module.exports = authenticationMiddleware;
