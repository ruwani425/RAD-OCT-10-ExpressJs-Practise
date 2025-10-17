import Route from "express"
import { getAll, saveProduct } from "../Controller/productController";

const productRoute = Route()
productRoute.get("/getAll",getAll)
productRoute.post("/saveProduct",saveProduct)
export default productRoute;