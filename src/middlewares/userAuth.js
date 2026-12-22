const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const User = require("../models/user.js");

const express = require("express");
const app = express();

app.use(cookieParser());
app.use(express.json());

const userAuth = async (req, res, next) => {
  console.log("Get request received for /userAuth");
  const token = req.cookies.token;
  try {
    if (!token) {
      throw new Error("Unauthorized access, no token provided");
    }
    const decoded = await jwt.verify(token, "Dev@Connect");
    const userId = decoded.userIdToken;
    User.findById(userId).then((user) => {
      if (!user) {
        res.status(404).send("User not found");
      }
      console.log("User found in userAuth:", user);
      req.user = user; // Attach the user object to the request for further use
      next();
    });
  } catch (error) {
    console.error("Error finding user:", error);
    res.status(500).send("Error finding user");
  }
};

module.exports = userAuth;
