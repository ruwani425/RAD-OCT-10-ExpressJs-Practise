import mongoose, { Document, Schema } from "mongoose";

//Define the Product interface (for TypeScript)
export interface IProduct extends Document {
  name: string;
  price: number;
  description?: string;
  category?: string;
  inStock?: boolean;
}

//Define the Mongoose schema
const productSchema = new Schema<IProduct>(
  {
    name: { type: String, required: true },
    price: { type: Number, required: true },
    description: { type: String },
    category: { type: String },
    inStock: { type: Boolean, default: true },
  },
  { timestamps: true }
);

//Create the Product model
export const Product = mongoose.model<IProduct>("Product", productSchema);
