import mongoose from "mongoose";

mongoose
  .connect("mongodb://127.0.0.1:27017/scatch")
  .then(() => {
    console.log("connected to mongo server");
  })
  .catch((err) => {
    console.log(err);
  });

export default mongoose.connection;
