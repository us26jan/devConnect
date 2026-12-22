const connectDB = require("./config/database.js");
const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const authRouter = require("./routes/authRouter.js");
const profileRouter = require("./routes/profileRouter.js");
const connectionRequestRouter = require("./routes/connectionRequestRouter.js");
const userRouter = require("./routes/userRouter.js");

app.use(cookieParser());
app.use(express.json());

//These routes serve as middleware now.
app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", connectionRequestRouter);
app.use("/", userRouter);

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
