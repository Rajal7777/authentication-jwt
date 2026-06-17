require("dotenv").config();

const express = require("express");
const app = express();

//route
app.get("/", (req, res) => {
  res.send("hello");
});

const Port = process.env.PORT | 3000;

const start = () => {
  app.listen(Port, console.log(`App is listening at port ${Port}`));
};

start();