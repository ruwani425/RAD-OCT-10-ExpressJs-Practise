import Route from "express"

import { addUser,updateUser,getAll } from "../Controller/userController"

const userRoute = Route()
userRoute.get("/getAllUsers",getAll)
userRoute.post("/addUser",addUser)
userRoute.put("/updateUser",updateUser)

export default userRoute

