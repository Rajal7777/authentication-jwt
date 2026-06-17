require("dotenv").config();
const express = require("express");
const NotFound = require("./middleware/not-found");
const midlewareErrorhandler = require("./middleware/error-handler");
const todo = require("./routes/todo");

const app = express();

//middleware
app.use(express.json());

//route
app.get("/", (req, res) => {
  res.send("hello");
});

app.use("/api/v1/todo", todo);

app.use(NotFound);
app.use(midlewareErrorhandler);

const Port = process.env.PORT || 3000;

const start = () => {
  app.listen(Port, console.log(`App is listening at port ${Port}`));
};

start();
