const connectDB = require('./databas.js');

const express = require('express');
const app = express();

app.use("/hello", (req, res, next) => {
    console.log("Hello from the middleware");
    next();
    res.send("USHA111133338855");

}, (req, res) => {
    console.log("Hello from the middleware222");

    res.send("USHA222");
});

app.use("/", (req, res) => {
    res.send("Hello from the server");
});

connectDB()
    .then(() => {
        console.log('MongoDB connected successfully!');
        app.listen(3000, () => {
            console.log('Server is running on port 3000');
        })
    })
    .catch((error) => {
        console.error('MongoDB connection error:', error.message);
    })



