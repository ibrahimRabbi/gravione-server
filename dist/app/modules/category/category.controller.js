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
exports.deleteCategoryController = exports.updateCategoryController = exports.getSingleCategoryController = exports.getAllCategoryController = exports.createCategoryController = void 0;
const catchAsync_1 = require("../../helper/catchAsync");
const http_status_1 = __importDefault(require("http-status"));
const category_services_1 = require("./category.services");
exports.createCategoryController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const data = Object.assign({}, req === null || req === void 0 ? void 0 : req.body);
    const createCategory = yield (0, category_services_1.createCategoryServices)(data);
    if (!createCategory) {
        throw new Error('faild to create category');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'category created successfully',
        data: createCategory
    });
}));
exports.getAllCategoryController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const categories = yield (0, category_services_1.getAllCategoryServices)();
    if (!categories) {
        throw new Error('categories not found');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'all categories retrived successfully',
        data: categories
    });
}));
exports.getSingleCategoryController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const category = yield (0, category_services_1.getSingleCategoryServices)((_a = req === null || req === void 0 ? void 0 : req.params) === null || _a === void 0 ? void 0 : _a.id);
    if (!category) {
        throw new Error('category not found');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'category retrived successfully',
        data: category
    });
}));
exports.updateCategoryController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const category = yield (0, category_services_1.updateCategoryServices)((_a = req === null || req === void 0 ? void 0 : req.params) === null || _a === void 0 ? void 0 : _a.id, req === null || req === void 0 ? void 0 : req.body);
    if (!category) {
        throw new Error('faild to update category');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'category updated successfully',
        data: category
    });
}));
exports.deleteCategoryController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const category = yield (0, category_services_1.deleteCategoryServices)((_a = req === null || req === void 0 ? void 0 : req.params) === null || _a === void 0 ? void 0 : _a.id);
    if (!category) {
        throw new Error('faild to delete category');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'category deleted successfully',
        data: category
    });
}));
