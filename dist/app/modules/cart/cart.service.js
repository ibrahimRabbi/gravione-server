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
Object.defineProperty(exports, "__esModule", { value: true });
exports.inserCartServices = void 0;
const product_model_1 = require("../products/product.model");
const cart_model_1 = require("./cart.model");
const inserCartServices = (req) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const checkExistancy = yield cart_model_1.cartModel.findOne({
        $and: [
            { userId: (_a = req.user) === null || _a === void 0 ? void 0 : _a._id },
            { productId: req.body.productId },
            { color: req.body.color },
            { size: req.body.size }
        ]
    });
    const findingMainSource = yield product_model_1.productModel.findById(req.body.productId);
    const stock = findingMainSource.stock;
    if (req.body.quantity > stock) {
        throw new Error('insufficient Quantity please reduce your quantity');
    }
    if (checkExistancy) {
        const totalQuantity = checkExistancy.quantity + req.body.quantity;
        if (totalQuantity > stock) {
            throw new Error('you have enough item in the cart');
        }
        else {
            const updating = yield cart_model_1.cartModel.findOneAndUpdate(checkExistancy._id, { quantity: checkExistancy.quantity + req.body.quantity }, { new: true });
            return updating;
        }
    }
    else {
        const inserting = yield cart_model_1.cartModel.create(Object.assign(Object.assign({}, req.body), { userId: (_b = req === null || req === void 0 ? void 0 : req.user) === null || _b === void 0 ? void 0 : _b._id }));
        return inserting;
    }
});
exports.inserCartServices = inserCartServices;
