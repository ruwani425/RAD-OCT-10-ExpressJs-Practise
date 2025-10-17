import { Request,Response } from "express";

export const addUser = (req:Request,res:Response) => {
    const body= req.body
    res.status(200).json({
        message:body
    })
}

export const getAll = (req:Request,res:Response) => {
    const body= req.body
    res.status(200).json({
        message:body
    })
}
export const updateUser = (req:Request,res:Response) => {
    const body= req.body
    res.status(200).json({
        message:body
    })
}