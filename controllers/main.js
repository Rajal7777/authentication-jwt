const login = (req, res) => {
  res.status(200).json({ msg: "Successfully login" });
};

const dashboard = (req, res) => {
  const luckNumber = Math.floor(Math.random() * 100);

  res
    .status(200)
    .json({ msg: "Sucessful", secret: `your luck number is ${luckNumber}` });
};

module.exports = {login, dashboard}