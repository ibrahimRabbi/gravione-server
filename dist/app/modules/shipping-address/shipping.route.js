"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shippingDetailsRoute = void 0;
const express_1 = require("express");
const shipping_controller_1 = require("./shipping.controller");
exports.shippingDetailsRoute = (0, express_1.Router)();
exports.shippingDetailsRoute.post('/create-details', shipping_controller_1.createShippingDetailsController);
exports.shippingDetailsRoute.get('/get-details', shipping_controller_1.getShippingDetailsController);
exports.shippingDetailsRoute.delete('/delete-details/:id', shipping_controller_1.deleteShippingDetailsController);
