import mongoose from "mongoose";

const ownerSchema = mongoose.Schema({
  fullname: { type: String },
  email: { type: String },
  password: { type: String }, 
  picture: { type: String },
  gstin: String,
  products: { type: Array, default: [] },
});

export default mongoose.model("owner", ownerSchema);
