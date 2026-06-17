const CustomAPiError = require("../errors/bad-request");
const jwt = require("jsonwebtoken");

const login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    throw new CustomAPiError("Credentials must be provided");
  }

  const id = new Date().getDate();
  const token = jwt.sign({ id, username }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });

  res.status(200).json({ msg: "User created", token });
};

const dashboard = async (req, res) => {
  console.log(req.user);
  const luckyNumber = Math.floor(Math.random() * 100);

  res.status(200).json({
    msg: `Successful username:${req.user.username}`,
    secret: `your luck number is ${luckyNumber}`,
  });
};

module.exports = { login, dashboard };
