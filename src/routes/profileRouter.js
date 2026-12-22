const userAuth = require("../middlewares/userAuth");

const express = require("express");
const profileRouter = express.Router();

profileRouter.get("/profile/view", userAuth, async (req, res, next) => {
  console.log("Get request received for /profile");
  try {
    if (req.user) {
      res.status(200).send(req.user);
    } 
  } catch (error) {
    console.error("Error finding user:", error);
    res.status(500).send("Error finding user");
  }
});

profileRouter.patch("/profile/edit", userAuth, async (req, res, next) => {
  console.log("Patch request received for /profile");
  try {
    if (req.user) {
      res.status(200).send(req.user);
    } 
  } catch (error) {
    console.error("Error finding user:", error);
    res.status(500).send("Error finding user");
  }
});

module.exports = profileRouter;