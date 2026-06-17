require("dotenv").config();
const express = require("express");
const NotFound = require("./middleware/not-found");
const errorHandlerMiddleware = require("./middleware/error-handler");
const mainRouter = require("./routes/main");

const app = express();

//middleware
app.use(express.static("./public"));
app.use(express.json());

//route
app.get("/", (req, res) => {
  res.send("hello");
});

app.use("/api/v1", mainRouter);

app.use(NotFound);
app.use(errorHandlerMiddleware);

const Port = process.env.PORT || 3000;

const start = () => {
  app.listen(Port, console.log(`App is listening at port ${Port}`));
};

start();
