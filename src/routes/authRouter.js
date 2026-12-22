const express = require("express");
const authRouter = express.Router();
const bcrypt = require("bcrypt");
const User = require("../models/user.js");

authRouter.post("/signup", async (req, res, next) => {
  console.log("Hello from the post signup middleware");
  const user = new User(req.body);
  const hashedPassword = await bcrypt.hash(user.password, 10);
  user.password = hashedPassword;
  user
    .save()
    .then(() => {
      res.status(201).send("User created successfully");
    })
    .catch((error) => {
      console.error("Error creating user:", error);
      res.status(500).send("Error creating user");
    });
});

authRouter.post("/login", async (req, res, next) => {
  try {
    if (!req.body.email || !req.body.password) {
      return res.status(400).send("Credentials not provided");
    } else {
      const user = await User.findOne({ email: req.body.email });
      if (!user) {
        return res.status(404).send("User not found");
      }

      //Using Schema method to validate password - Best practice to keep the logic in the model
      const isMatch = await user.validatePassword(req.body.password);

      if (!isMatch) {
        return res.status(401).send("Invalid credentials 44");
      }

      //Using Schema method to generate JWT token - Best practice to keep the logic in the model
      let token = await user.getJWT();

      res.cookie("token", token, { httpOnly: true });
      res.status(200).send("Login successful");
    }
  } catch (error) {
    console.error("Error logging in:", error);
    res.status(500).send("Error logging in");
  }
});

authRouter.post("/logout", async (req, res, next) => {
  try {
    res.clearCookie("token");
    res.status(200).send("Logout successful");
  } catch (error) {
    console.error("Error logging out:", error);
    res.status(500).send("Error logging out");
  }
});

module.exports = authRouter;