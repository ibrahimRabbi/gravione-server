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
exports.deleteOrderServices = exports.updateOrderFieldsServices = exports.updatePaymentStatusServices = exports.updateOrderStatusServices = exports.getUserOrdersServices = exports.getSingleOrderServices = exports.getAllOrderServices = exports.createOrderServices = void 0;
const order_model_1 = require("./order.model");
const idGenerator_1 = __importDefault(require("../../helper/idGenerator"));
const cart_model_1 = require("../cart/cart.model");
const mongoose_1 = __importDefault(require("mongoose"));
const createOrderServices = (req) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const session = yield mongoose_1.default.startSession();
    try {
        session.startTransaction();
        const checkingPendingOrder = yield order_model_1.Order.findOne({ userId: (_a = req.user) === null || _a === void 0 ? void 0 : _a._id, orderStatus: 'pending' }).session(session);
        if (checkingPendingOrder) {
            throw new Error('You have a pending order. Please complete or cancel it before creating a new one.');
        }
        const orderData = Object.assign(Object.assign({}, req.body), { orderId: (0, idGenerator_1.default)(), userId: req.user._id });
        const order = yield order_model_1.Order.create([orderData], { session });
        if (!order) {
            throw new Error('failed to create order');
        }
        const deletingCartData = yield cart_model_1.cartModel.deleteMany({ userId: (_b = req === null || req === void 0 ? void 0 : req.user) === null || _b === void 0 ? void 0 : _b._id }, { session });
        if (!deletingCartData) {
            throw new Error('failed to delete cart');
        }
        yield session.commitTransaction();
        session.endSession();
        return order[0];
    }
    catch (error) {
        yield session.abortTransaction();
        session.endSession();
        throw error;
    }
});
exports.createOrderServices = createOrderServices;
// Get all orders (Admin only)
const getAllOrderServices = (...args_1) => __awaiter(void 0, [...args_1], void 0, function* (page = 1, limit = 10, search) {
    const skipValue = (page - 1) * limit;
    let query = {};
    if (search) {
        const searchRegex = { $regex: search, $options: 'i' };
        query.$or = [
            { orderId: searchRegex },
            { orderStatus: searchRegex },
            { paymentStatus: searchRegex }
        ];
    }
    if (search === 'all') {
        query = {};
    }
    const orders = yield order_model_1.Order.find(query)
        .sort({ createdAt: -1 })
        .skip(skipValue)
        .limit(limit)
        .populate('userId', 'userName email')
        .populate('deliverDetails');
    const totalDocuments = yield order_model_1.Order.find(query).countDocuments();
    return {
        orders,
        totalDocuments,
        currentPage: page,
        limitValue: limit
    };
});
exports.getAllOrderServices = getAllOrderServices;
// Get single order by ID (Admin only)
const getSingleOrderServices = (orderId) => __awaiter(void 0, void 0, void 0, function* () {
    const order = yield order_model_1.Order.findById(orderId)
        .populate('userId', 'fullName email phone')
        .populate('deliverDetails')
        .populate('items.productId', 'title price coverImage subCategory');
    return order;
});
exports.getSingleOrderServices = getSingleOrderServices;
// Get orders by user ID
const getUserOrdersServices = (req) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const orders = yield order_model_1.Order.find({ userId: (_a = req.user) === null || _a === void 0 ? void 0 : _a._id })
        .sort({ createdAt: -1 })
        .populate('deliverDetails');
    return orders;
});
exports.getUserOrdersServices = getUserOrdersServices;
// Update order status (Admin only)
const updateOrderStatusServices = (orderId, status) => __awaiter(void 0, void 0, void 0, function* () {
    const updatedOrder = yield order_model_1.Order.findByIdAndUpdate(orderId, { orderStatus: status }, { new: true, runValidators: true });
    return updatedOrder;
});
exports.updateOrderStatusServices = updateOrderStatusServices;
// Update payment status (Admin only)
const updatePaymentStatusServices = (orderId, paymentStatus) => __awaiter(void 0, void 0, void 0, function* () {
    const updatedOrder = yield order_model_1.Order.findByIdAndUpdate(orderId, { paymentStatus: paymentStatus }, { new: true, runValidators: true });
    return updatedOrder;
});
exports.updatePaymentStatusServices = updatePaymentStatusServices;
// Update any field on order document (Admin only)
const updateOrderFieldsServices = (orderId, updateData) => __awaiter(void 0, void 0, void 0, function* () {
    const allowedFields = [
        'totalQuantity',
        'shippingCharge',
        'totalAmount',
        'color',
        'size',
        'paymentStatus',
        'orderStatus',
        'deliverDetails'
    ];
    const filteredData = {};
    Object.keys(updateData).forEach(key => {
        if (allowedFields.includes(key)) {
            filteredData[key] = updateData[key];
        }
    });
    const updatedOrder = yield order_model_1.Order.findByIdAndUpdate(orderId, filteredData, { new: true, runValidators: true, context: 'query' });
    return updatedOrder;
});
exports.updateOrderFieldsServices = updateOrderFieldsServices;
;
// Delete order (Admin only)
const deleteOrderServices = (orderId) => __awaiter(void 0, void 0, void 0, function* () {
    const deletedOrder = yield order_model_1.Order.findByIdAndDelete(orderId);
    return deletedOrder;
});
exports.deleteOrderServices = deleteOrderServices;
