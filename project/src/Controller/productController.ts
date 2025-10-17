import { Request, Response } from "express"
import { Product } from "../Model/productModel"


export const getAll = (req:Request,res:Response) => {
    const body = req.body
    res.status(200).json({
        message:"All products"
    })
}

export const saveProduct = async (req:Request,res:Response) => {
    try {
        const { name, price, description, category, inStock } = req.body;
    
        const product = new Product({
          name,
          price,
          description,
          category,
          inStock,
        });
    
        const savedProduct = await product.save();
        res.status(201).json({
          message: "Product saved successfully",
          product: savedProduct,
        });
      } catch (error: any) {
        res.status(500).json({
          message: "Failed to save product",
          error: error.message,
        });
      }    
}