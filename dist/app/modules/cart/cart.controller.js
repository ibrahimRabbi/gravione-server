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
exports.getCartController = exports.updateCartController = exports.removeFromCartController = exports.addToCartController = void 0;
const catchAsync_1 = require("../../helper/catchAsync");
const cart_model_1 = require("./cart.model");
const http_status_1 = __importDefault(require("http-status"));
const cart_service_1 = require("./cart.service");
exports.addToCartController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const insertingData = yield (0, cart_service_1.inserCartServices)(req);
    if (!insertingData) {
        throw new Error('failed to add item to cart');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: "item added to cart successfully",
        data: insertingData
    });
}));
exports.removeFromCartController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const deleting = yield cart_model_1.cartModel.findByIdAndDelete(req.params.id);
    if (!deleting) {
        throw new Error('failed to remove item from cart');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: "item removed from cart successfully",
        data: deleting
    });
}));
exports.updateCartController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const updating = yield cart_model_1.cartModel.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true, context: 'query' });
    if (!updating) {
        throw new Error('failed to update cart item');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: "cart item updated successfully",
        data: updating
    });
}));
exports.getCartController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const cartItems = yield cart_model_1.cartModel.find({ userId: (_a = req.user) === null || _a === void 0 ? void 0 : _a._id }).populate('productId', 'price title coverImage');
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: "cart items retrieved successfully",
        data: cartItems
    });
}));
