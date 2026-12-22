const express = require("express");
const userRouter = express.Router();
const User = require("../models/user.js");
const { isUpdateAllowed } = require("../utils/validations.js");

const userAuth = require("../middlewares/userAuth.js");

userRouter.get("/users", async (req, res, next) => {
  console.log("Get request received for /users");
  User.find()
    .then((user) => {
      if (user) {
        res.status(200).send(user);
      } else {
        res.status(404).send("User not found");
      }
    })
    .catch((error) => {
      console.error("Error finding user:", error);
      res.status(500).send("Error finding user");
    });
});

userRouter.delete("/users", (req, res, next) => {
  console.log("Delete request received for /users");
  const userId = req.body.id;
  User.findByIdAndDelete(userId)
    .then((user) => {
      if (user) {
        res.status(200).send("User deleted successfully");
      } else {
        res.status(404).send("User not found");
      }
    })
    .catch((error) => {
      console.error("Error deleting user:", error);
      res.status(500).send("Error deleting user");
    });
});

userRouter.patch("/users", userAuth, async (req, res, next) => {
  console.log("Edit request received for /users", req.body);

  try {
    const loggedInUser = req.body;

    const updatesAllowed = await isUpdateAllowed(loggedInUser);
    if (!updatesAllowed) {
      throw new Error("Invalid updates. Only firstName, lastName, age, and gender can be updated.");
    }
    //set logged in user data to update
    Object.keys(loggedInUser).forEach((key) => {
      req.user[key] = loggedInUser[key];
    });
    console.log("Edited request received for /users", req.user);
    await req.user.save();
    res.status(200).send(`${req.user.firstName}'s profile updated successfully`);
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).send("Error updating user");
  }
});

module.exports = userRouter;
