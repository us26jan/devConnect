const mongoose = require('mongoose');
const username = encodeURIComponent("us26jan_db_user");
const password = encodeURIComponent("SUgg5h36hKKWUltJ");

const connectDB = async () => {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(
  `mongodb://${username}:${password}@ac-bgwlzjg-shard-00-00.6xlb83c.mongodb.net:27017,ac-bgwlzjg-shard-00-01.6xlb83c.mongodb.net:27017,ac-bgwlzjg-shard-00-02.6xlb83c.mongodb.net:27017/devConnect?ssl=true&replicaSet=atlas-e0248l-shard-0&authSource=admin`
);
    console.log("MongoDB Connected");
};


module.exports = connectDB;

