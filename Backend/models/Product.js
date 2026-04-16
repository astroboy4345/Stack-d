import mongoose from "mongoose";

const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  edition: String,
  isbn: String,
  price: String,
  quantity:String,
  condition: String,
  image: [{ type: String }]
},{ _id:false });

const electronicsSchema = new mongoose.Schema({
  product: String,
  brand: String,
  model: String,
  warranty: String,
  price: String,
  quantity:String,
  condition: String,
  image: [{ type: String }]
},{ _id:false });

const notesSchema = new mongoose.Schema({
  title: String,
  subject: String,
  author: String,
  semester: String,
  price: String,
  quantity:String,
  condition: String,
  image: [{ type: String }]
},{ _id:false });

const accessoriesSchema = new mongoose.Schema({
  accessory: String,
  brand: String,
  description: String,
  price: String,
  quantity:String,
  condition: String,
  image: [{ type: String }]
},{ _id:false });

const othersSchema = new mongoose.Schema({
  itemName: String,
  description: String,
  price: String,
  quantity:String,
  condition: String,
  image: [{ type: String }]
},{ _id:false });

const productSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null
  },

  userEmail: String,

  title: {
    type: String,
    required: true
  },

  campus: String,
  college: String,
  collegeCity: String,
  collegeState: String,
  country: String,

  category: {
    type: String,
    enum: ["books","electronics","notes","accessories","others"],
    required: true
  },

  books: bookSchema,
  electronics: electronicsSchema,
  notes: notesSchema,
  accessories: accessoriesSchema,
  others: othersSchema

},{ timestamps:true });

export default mongoose.model("Product", productSchema);