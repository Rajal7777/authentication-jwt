const jwt = require("jsonwebtoken");
const CustomAPiError = require("../errors/bad-request");

const login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    throw new CustomAPiError("credintail must be provided");
  }

  const id = new Date().getDate();
  const token = jwt.sign({ id, username }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });

  res.status(200).json({ msg: "User created", token });
};

const dashboard = async (req, res) => {
  const authheader = req.headers.authorization;
//   console.log(authheader);

  if (!authheader || !authheader.startsWith("bearer ")) {
    throw new CustomAPiError("credential must be provided", 401);
  }
  const token = authheader.split(" ")[1];
  console.log("token",token);

  console.log(req.headers);
  const luckNumber = Math.floor(Math.random() * 100);

  res
    .status(200)
    .json({ msg: "Sucessful", secret: `your luck number is ${luckNumber}` });
};

module.exports = { login, dashboard };
