const mongoose = require('mongoose');
const uri = "mongodb+srv://vyshuk806_db_user:vyshnavi@cluster0.7jaygrr.mongodb.net/?appName=Cluster0";

console.log("Attempting to connect...");
mongoose.connect(uri)
  .then(() => {
    console.log("Connected successfully!");
    process.exit(0);
  })
  .catch(err => {
    console.error("Connection failed:", err.message);
    process.exit(1);
  });
