import mongoose from "mongoose";
import config from "config";

mongoose
  .connect(`${config.get("MONGODB_URI")}/scatch`)
  .then(() => {
    console.log("connected to mongo");
  })
  .catch((err) => {
    console.log(err.message);
  });

export default mongoose.connection;
