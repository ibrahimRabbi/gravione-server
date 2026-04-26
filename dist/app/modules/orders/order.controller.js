"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteOrderController = exports.addNoteToOrderController = exports.updateOrderFieldsController = exports.updatePaymentStatusController = exports.updateOrderStatusController = exports.getUserOrdersController = exports.getSingleOrderController = exports.getAllOrderController = exports.createOrderController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const catchAsync_1 = require("../../helper/catchAsync");
const order_services_1 = require("./order.services");
const order_model_1 = require("./order.model");
exports.createOrderController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const order = yield (0, order_services_1.createOrderServices)(req);
    if (!order) {
        throw new Error('Failed to create order');
    }
    res.status(http_status_1.default.CREATED).json({
        success: true,
        status: http_status_1.default.CREATED,
        message: 'Order created successfully',
        data: order
    });
}));
// Get all orders (Admin only)
exports.getAllOrderController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c;
    if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.role) !== 'admin') {
        throw new Error('Unauthorized access');
    }
    const pageNumber = parseInt((_b = req === null || req === void 0 ? void 0 : req.query) === null || _b === void 0 ? void 0 : _b.page) || 1;
    const limitValue = parseInt((_c = req.query) === null || _c === void 0 ? void 0 : _c.limit) || 10;
    const search = req.query.search;
    const result = yield (0, order_services_1.getAllOrderServices)(pageNumber, limitValue, search);
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'All orders retrieved successfully',
        data: result.orders,
        meta: {
            totalDocuments: result.totalDocuments,
            currentPage: result.currentPage,
            limitValue: result.limitValue
        }
    });
}));
// Get single order by ID (Admin only)
exports.getSingleOrderController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.role) !== 'admin') {
        throw new Error('Unauthorized access. Admin only.');
    }
    const order = yield (0, order_services_1.getSingleOrderServices)(req.params.id);
    if (!order) {
        throw new Error('Order not found');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'Order retrieved successfully',
        data: order
    });
}));
// Get user's own orders
exports.getUserOrdersController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const orders = yield (0, order_services_1.getUserOrdersServices)(req);
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'User orders retrieved successfully',
        data: orders
    });
}));
// Update order status (Admin only)
exports.updateOrderStatusController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.role) !== 'admin') {
        throw new Error('Unauthorized access');
    }
    const { status: orderStatus } = req.body;
    if (!orderStatus) {
        throw new Error('Order status is required');
    }
    const validStatuses = ['pending', 'confirmed', 'in-transit', 'delivered', 'on-hold', 'cancelled'];
    if (!validStatuses.includes(orderStatus)) {
        throw new Error('Invalid order status');
    }
    const updatedOrder = yield (0, order_services_1.updateOrderStatusServices)(req.params.id, orderStatus);
    if (!updatedOrder) {
        throw new Error('Failed to update order status');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'Order status updated successfully',
        data: updatedOrder
    });
}));
// Update payment status (Admin only)
exports.updatePaymentStatusController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.role) !== 'admin') {
        throw new Error('Unauthorized access. Admin only.');
    }
    const { paymentStatus } = req.body;
    if (!paymentStatus) {
        throw new Error('Payment status is required');
    }
    if (!['paid', 'unpaid'].includes(paymentStatus)) {
        throw new Error('Invalid payment status. Must be "paid" or "unpaid"');
    }
    const updatedOrder = yield (0, order_services_1.updatePaymentStatusServices)(req.params.id, paymentStatus);
    if (!updatedOrder) {
        throw new Error('Failed to update payment status');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'Payment status updated successfully',
        data: updatedOrder
    });
}));
// Update any field on order document (Admin only)
exports.updateOrderFieldsController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.role) !== 'admin') {
        throw new Error('Unauthorized access. Admin only.');
    }
    const updateData = req.body;
    if (!updateData || Object.keys(updateData).length === 0) {
        throw new Error('No data provided for update');
    }
    const updatedOrder = yield (0, order_services_1.updateOrderFieldsServices)(req.params.id, updateData);
    if (!updatedOrder) {
        throw new Error('Failed to update order');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'Order updated successfully',
        data: updatedOrder
    });
}));
// Add note to order (Admin only)
exports.addNoteToOrderController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.role) !== 'admin') {
        throw new Error('Unauthorized access. Admin only.');
    }
    const data = Object.assign(Object.assign({}, req.body), { date: new Date().toLocaleDateString(), time: new Date().toLocaleTimeString() });
    console.log(req === null || req === void 0 ? void 0 : req.params);
    const updatedOrder = yield order_model_1.Order.findByIdAndUpdate((_b = req === null || req === void 0 ? void 0 : req.params) === null || _b === void 0 ? void 0 : _b.id, { $push: { notes: data } }, { new: true, runValidators: true });
    if (!updatedOrder) {
        throw new Error(' faild to add notes');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'Note added to order successfully',
        data: updatedOrder
    });
}));
// Delete order (Admin only)
exports.deleteOrderController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    if (((_a = req.user) === null || _a === void 0 ? void 0 : _a.role) !== 'admin') {
        throw new Error('Unauthorized access. Admin only.');
    }
    const deletedOrder = yield (0, order_services_1.deleteOrderServices)(req.params.id);
    if (!deletedOrder) {
        throw new Error('Failed to delete order');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'Order deleted successfully',
        data: deletedOrder
    });
}));
