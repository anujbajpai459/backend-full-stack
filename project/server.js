const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");

const app = express();
app.use(express.json());
app.use(cookieParser());
const connection = async () => {
  try {
    await mongoose.connect(
      "mongodb://localhost:27017/authdb"
    );
    console.log(
      "MongoDB Connected"
    );

  } catch (error) {
    console.error(error);
  }
};

connection();
const userRouter =
require("./router/userRouter");
app.use("/api", userRouter);

app.listen(3002, () => {
  console.log(
    "Server Running on Port 3002"
  );
});