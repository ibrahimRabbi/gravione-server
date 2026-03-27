"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cartRoute = void 0;
const express_1 = __importDefault(require("express"));
const cart_controller_1 = require("./cart.controller");
const authentication_1 = require("../../middleware/authentication");
exports.cartRoute = express_1.default.Router();
exports.cartRoute.post('/add-to-cart', authentication_1.authentication, cart_controller_1.addToCartController);
exports.cartRoute.get('/get-cart', authentication_1.authentication, cart_controller_1.getCartController);
// Remove item from cart by id
exports.cartRoute.delete('/:id', authentication_1.authentication, cart_controller_1.removeFromCartController);
// Update cart item by id
exports.cartRoute.patch('/update-cart/:id', authentication_1.authentication, cart_controller_1.updateCartController);
