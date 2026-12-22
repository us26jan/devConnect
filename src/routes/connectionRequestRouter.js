const express = require("express");
const connectionRouter = express.Router();
const userAuth = require("../middlewares/userAuth.js");

connectionRouter.get("/connectionRequest", userAuth, async (req, res, next) => {
  console.log("Request received for /connectionRequest", req);
  try {
    let userFound = req.user;
    console.log("User found:", userFound);
    if (userFound) {
      res.status(200).send(req.user);
    } else {
      res.status(404).send("User not found");
    }
  } catch (error) {
    console.error("Error finding user:", error);
    res.status(500).send("Error finding user");
  }
});

module.exports = connectionRouter;
