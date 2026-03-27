import { Router } from "express";
import { createProductController, getAllProductController, getFeaturesProductController, getSingleProductController } from "./product.controller";

export const productRoute = Router()

productRoute.post('/create', createProductController)
productRoute.get('/get-product', getAllProductController)
productRoute.get('/features-product', getFeaturesProductController)
productRoute.get('/get-single-product/:id', getSingleProductController)