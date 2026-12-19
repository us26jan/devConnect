const connectDB = require("./databas.js");
const User = require("../models/user.js");
const express = require("express");
const app = express();
const bcrypt = require("bcrypt");

app.use(express.json());

app.post("/signup", async (req, res, next) => {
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

app.post("/login", async (req, res, next) => {
  try {
    if (!req.body.email || !req.body.password) {
      return res.status(400).send("Credentials not provided");
    } else {
      const user = await User.findOne({ email: req.body.email });
      if (!user) {
        return res.status(404).send("User not found");
      }
      const isMatch = await bcrypt.compare(req.body.password, user.password);
      if (!isMatch) {
        return res.status(401).send("Invalid credentials 44");
      }
      res.status(200).send("Login successful");
    }
  } catch (error) {
    console.error("Error logging in:", error);
    res.status(500).send("Error logging in");
  }
});

app.get("/users", async (req, res, next) => {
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

app.delete("/users", (req, res, next) => {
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

app.patch("/users", (req, res, next) => {
  console.log("Patch request received for /users");

  const userId = req.body.id;
  const updateData = req.body;
  try {
    const isUpdateAllowed = (updates) => {
      const allowedUpdates = [
        "firstName",
        "lastName",
        "email",
        "age",
        "gender",
        "password",
      ];
      const updatesData = Object.keys(req.body);
      return updatesData.every((update) => allowedUpdates.includes(update));
    };
    if (!isUpdateAllowed(updateData)) {
      throw new Error("Invalid updates");
    }
    User.findByIdAndUpdate(userId, updateData, {
      new: true,
      runValidators: true,
    }).then((user) => {
      if (user) {
        res.status(200).send("User updated successfully");
      } else {
        res.status(404).send("User not found");
      }
    });
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(500).send("Error updating user");
  }
});

app.use("/", (req, res) => {
  res.send("Hello from the server");
});

connectDB()
  .then(() => {
    console.log("MongoDB connected successfully!");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
  });
