import { Router } from "express";
import { createShippingDetailsController, deleteShippingDetailsController, getShippingDetailsController } from "./shipping.controller";
 

export const shippingDetailsRoute = Router()

shippingDetailsRoute.post('/create-details',  createShippingDetailsController)
shippingDetailsRoute.get('/get-details',   getShippingDetailsController)
shippingDetailsRoute.delete('/delete-details/:id',   deleteShippingDetailsController)