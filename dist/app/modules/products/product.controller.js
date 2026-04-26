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
exports.updateProductController = exports.getSingleProductController = exports.getFeaturesProductController = exports.searchProductController = exports.getAllProductController = exports.createProductController = void 0;
const catchAsync_1 = require("../../helper/catchAsync");
const product_model_1 = require("./product.model");
const http_status_1 = __importDefault(require("http-status"));
exports.createProductController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    if (((_a = req === null || req === void 0 ? void 0 : req.user) === null || _a === void 0 ? void 0 : _a.role) !== 'admin') {
        throw new Error('Unauthorized user to create product');
    }
    const creating = yield product_model_1.productModel.create(req.body);
    if (!creating) {
        throw new Error('faild to create product');
    }
    res.status(http_status_1.default.CREATED).json({
        success: true,
        status: http_status_1.default.CREATED,
        message: "product created successfully",
        data: creating
    });
}));
exports.getAllProductController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c;
    const queryObject = Object.assign({}, req.query);
    const excludeFields = ['page', 'limit', 'sort', 'fields', 'filter'];
    excludeFields.forEach(field => delete queryObject[field]);
    const pageNumber = parseInt(req.query.page) || 1;
    const limitValue = parseInt(req.query.limit) || 10;
    const skipValue = (pageNumber - 1) * limitValue;
    let totalDocument = yield product_model_1.productModel.countDocuments(queryObject);
    let data = yield product_model_1.productModel.find({ $and: [queryObject] }).skip(skipValue).limit(limitValue);
    if (!data) {
        throw new Error('faild to retrived product');
    }
    if (((_a = req === null || req === void 0 ? void 0 : req.query) === null || _a === void 0 ? void 0 : _a.filter) === 'new-arrival') {
        totalDocument = yield product_model_1.productModel.countDocuments({ listing: (_b = req === null || req === void 0 ? void 0 : req.query) === null || _b === void 0 ? void 0 : _b.filter });
        data = yield product_model_1.productModel.find({ listing: (_c = req === null || req === void 0 ? void 0 : req.query) === null || _c === void 0 ? void 0 : _c.filter }).sort({ createdAt: -1 }).skip(skipValue).limit(limitValue);
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: "product retrivred successfully",
        data: data,
        meta: {
            totalDocument,
            pageNumber,
            limitValue
        }
    });
}));
exports.searchProductController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const pageNumber = parseInt(req.query.page) || 1;
    const limitValue = parseInt(req.query.limit) || 10;
    const skipValue = (pageNumber - 1) * limitValue;
    const search = req.query.search;
    const data = yield product_model_1.productModel.find({
        $or: [
            { title: { $regex: search, $options: 'i' } },
            { subCategory: { $regex: search, $options: 'i' } },
            { category: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
            { materials: { $in: [search] } },
        ]
    })
        .sort({ createdAt: -1 })
        .skip(skipValue)
        .limit(limitValue);
    if (!data) {
        throw new Error('faild to retrived product');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: "product retrivred successfully",
        data: data,
        meta: {
            totalDocument: 50,
            pageNumber,
            limitValue
        }
    });
}));
exports.getFeaturesProductController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const data = yield product_model_1.productModel.find({ listing: 'features' }).limit(3);
    if (!data) {
        throw new Error('faild to retrived product');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: "product retrivred successfully",
        data,
    });
}));
exports.getSingleProductController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const creating = yield product_model_1.productModel.findById((_a = req === null || req === void 0 ? void 0 : req.params) === null || _a === void 0 ? void 0 : _a.id);
    if (!creating) {
        throw new Error('faild to retrived product');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: "product retrivred successfully",
        data: creating
    });
}));
exports.updateProductController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    if (((_a = req === null || req === void 0 ? void 0 : req.user) === null || _a === void 0 ? void 0 : _a.role) !== 'admin') {
        throw new Error('Unauthorized user to update product');
    }
    const creating = yield product_model_1.productModel.findByIdAndUpdate((_b = req === null || req === void 0 ? void 0 : req.params) === null || _b === void 0 ? void 0 : _b.id, req === null || req === void 0 ? void 0 : req.body, { runValidators: true, new: true, context: 'query' });
    if (!creating) {
        throw new Error('faild to update product');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: "product update successfully",
        data: creating
    });
}));
