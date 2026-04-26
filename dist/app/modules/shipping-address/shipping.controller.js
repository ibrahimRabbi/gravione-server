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
exports.deleteShippingDetailsController = exports.getShippingDetailsController = exports.createShippingDetailsController = void 0;
const catchAsync_1 = require("../../helper/catchAsync");
const shipping_model_1 = require("./shipping.model");
const http_status_1 = __importDefault(require("http-status"));
exports.createShippingDetailsController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const checkExistancy = yield shipping_model_1.shippingModel.findOne({
        userId: (_a = req === null || req === void 0 ? void 0 : req.user) === null || _a === void 0 ? void 0 : _a._id,
        fullName: req.body.fullName,
        phoneNumber: req.body.phoneNumber,
        district: req.body.district,
        address: req.body.address
    });
    if (checkExistancy) {
        throw new Error('this details already added');
    }
    const creatingShippingDetails = yield shipping_model_1.shippingModel.create(Object.assign({ userId: (_b = req === null || req === void 0 ? void 0 : req.user) === null || _b === void 0 ? void 0 : _b._id }, req.body));
    if (!creatingShippingDetails) {
        throw new Error('faild to add details');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: "details has been added successfully",
        data: creatingShippingDetails
    });
}));
exports.getShippingDetailsController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const gettingShippingDetails = yield shipping_model_1.shippingModel.find({ userId: (_a = req === null || req === void 0 ? void 0 : req.user) === null || _a === void 0 ? void 0 : _a._id });
    if (!gettingShippingDetails) {
        throw new Error('faild to get details');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: "details has been retrived successfully",
        data: gettingShippingDetails
    });
}));
exports.deleteShippingDetailsController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const deletingShippingDetails = yield shipping_model_1.shippingModel.findByIdAndDelete(req.params.id);
    if (!deletingShippingDetails) {
        throw new Error('faild to delete details');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: "details has been deleted successfully",
        data: deletingShippingDetails
    });
}));
