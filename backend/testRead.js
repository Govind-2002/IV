const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/vedicVirasat", {
  useNewUrlParser: true,
  useUnifiedTopology: true
});

const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String,
  role: String
});

const User = mongoose.model("User", userSchema);

mongoose.connection.once("open", async () => {
  const users = await User.find({});
  console.log("Users in DB:", users);
  mongoose.connection.close();
});
