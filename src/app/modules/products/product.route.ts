import { Router } from "express";
import { createProductController, getAllProductController, getFeaturesProductController, getSingleProductController, searchProductController, updateProductController } from "./product.controller";
import { authentication } from "../../middleware/authentication";

export const productRoute = Router()

productRoute.post('/create', authentication, createProductController)
productRoute.get('/get-product', getAllProductController)
productRoute.get('/search-product', searchProductController)
productRoute.get('/features-product', getFeaturesProductController)
productRoute.get('/get-single-product/:id', getSingleProductController)
productRoute.patch('/update-product/:id', authentication , updateProductController)