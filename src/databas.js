const mongoose = require('mongoose');

const connectDB = async () => {
    await mongoose.connect("mongodb+srv://us26jan_db_user:SUgg5h36hKKWUltJ@nodeproject.6xlb83c.mongodb.net/devConnect");
}

module.exports = connectDB;

