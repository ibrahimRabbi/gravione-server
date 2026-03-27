"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderRoute = void 0;
const express_1 = require("express");
const authentication_1 = require("../../middleware/authentication");
const order_controller_1 = require("./order.controller");
exports.orderRoute = (0, express_1.Router)();
// Protected routes (authentication required)
exports.orderRoute.use(authentication_1.authentication);
exports.orderRoute.post('/create', order_controller_1.createOrderController);
exports.orderRoute.get('/my-orders', order_controller_1.getUserOrdersController);
// Admin only routes
exports.orderRoute.get('/', order_controller_1.getAllOrderController);
exports.orderRoute.get('/:id', order_controller_1.getSingleOrderController);
exports.orderRoute.patch('/:id/status', order_controller_1.updateOrderStatusController);
exports.orderRoute.patch('/:id/payment-status', order_controller_1.updatePaymentStatusController);
exports.orderRoute.patch('/:id', order_controller_1.updateOrderFieldsController);
exports.orderRoute.post('/:id/note', order_controller_1.addNoteToOrderController);
exports.orderRoute.delete('/:id', order_controller_1.deleteOrderController);
