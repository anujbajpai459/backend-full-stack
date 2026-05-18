const express = require("express");
const app = express();

const mongoose = require("mongoose");

const connection = async () => {
  try {

    await mongoose.connect(
      "mongodb://localhost:27017/demo1"
    );

    console.log("MongoDB Connected");

  } catch (error) {
    console.log(error);
  }
};

connection();

const customMiddlewareQuery = (
  req,
  res,
  next
) => {

  console.log(
    "Query:",
    req.query.age
  );

  if (
    !req.query.age ||
    req.query.age < 18
  ) {

    return res.send(
      "<h1>You are not allowed</h1>"
    );
  }

  next();
};

app.get(
  "/login",
  customMiddlewareQuery,
  (req, res) => {

    res.send(
      "<h1>Hello, Login</h1>"
    );
  }
);

app.get("/user", (req, res) => {
  res.send("<h1>Hello, User</h1>");
});

app.get("/products", (req, res) => {
  res.send("<h1>Hello, Products</h1>");
});

app.listen(3001, () => {
  console.log("Server is running");
});