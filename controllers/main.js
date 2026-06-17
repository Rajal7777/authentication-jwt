const jwt = require("jsonwebtoken");
const BadRequestError = require("../errors/bad-request");

const login = (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    throw new BadRequestError("credintail must be provided");
  }

  const id = new Date().getDate();
  const token = jwt.sign({ id, username }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });

  res.status(200).json({ msg: "User created", token });
};

const dashboard = (req, res) => {
  const luckNumber = Math.floor(Math.random() * 100);

  res
    .status(200)
    .json({ msg: "Sucessful", secret: `your luck number is ${luckNumber}` });
};

module.exports = { login, dashboard };
