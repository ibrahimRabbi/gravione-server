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
exports.deleteUserController = exports.getAllUserController = exports.getSingleUserController = exports.getSavedProductController = exports.removeSavedProductController = exports.savedProductsController = exports.verifySignUpController = exports.createUserController = exports.createUserForStartBusinessController = void 0;
const user_services_1 = require("./user.services");
const http_status_1 = __importDefault(require("http-status"));
const catchAsync_1 = require("../../helper/catchAsync");
const user_model_1 = __importDefault(require("./user.model"));
const config_1 = require("../../config");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
exports.createUserForStartBusinessController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const checkExistancy = yield user_model_1.default.findOne({ email: req.body.email });
    if (checkExistancy) {
        throw new Error('user already exists');
    }
    const creatingMainUser = yield user_model_1.default.create(req.body);
    if (!creatingMainUser) {
        throw new Error('faild to create user');
    }
    const credentials = {
        userName: creatingMainUser.userName,
        email: creatingMainUser.email,
        userId: creatingMainUser === null || creatingMainUser === void 0 ? void 0 : creatingMainUser._id
    };
    const accessToken = jsonwebtoken_1.default.sign(credentials, config_1.envData.secretKey, { expiresIn: '15d' });
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'sign Up successfully',
        token: accessToken
    });
}));
exports.createUserController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const createUser = yield (0, user_services_1.createUserServices)(req.body);
    if (!createUser) {
        throw new Error('faild to create user');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'verification code sent to email successfully',
        verificationToken: createUser
    });
}));
exports.verifySignUpController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const createUser = yield (0, user_services_1.signUpOtpServices)(req);
    if (!createUser) {
        throw new Error('faild to create user');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'user verified successfully',
        token: createUser
    });
}));
exports.savedProductsController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const savingProduct = yield user_model_1.default.findByIdAndUpdate((_a = req === null || req === void 0 ? void 0 : req.user) === null || _a === void 0 ? void 0 : _a._id, {
        $addToSet: { savedProducts: (_b = req === null || req === void 0 ? void 0 : req.body) === null || _b === void 0 ? void 0 : _b.productId }
    }, { new: true, runValidators: true, context: 'query' });
    if (!savingProduct) {
        throw new Error('failed to save product');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'product saved successfully',
        data: savingProduct
    });
}));
exports.removeSavedProductController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const removingProduct = yield user_model_1.default.findByIdAndUpdate((_a = req === null || req === void 0 ? void 0 : req.user) === null || _a === void 0 ? void 0 : _a._id, {
        $pull: { savedProducts: (_b = req === null || req === void 0 ? void 0 : req.body) === null || _b === void 0 ? void 0 : _b.productId }
    }, { new: true, runValidators: true, context: 'query' });
    if (!removingProduct) {
        throw new Error('failed to remove product');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'product removed successfully',
        data: removingProduct
    });
}));
exports.getSavedProductController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    const getSavedProduct = yield user_model_1.default.findById((_a = req === null || req === void 0 ? void 0 : req.user) === null || _a === void 0 ? void 0 : _a._id).populate('savedProducts').select('savedProducts');
    if (!getSavedProduct) {
        throw new Error('failed to get saved product');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'saved products retrieved successfully',
        data: getSavedProduct
    });
}));
exports.getSingleUserController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    if (((_a = req === null || req === void 0 ? void 0 : req.user) === null || _a === void 0 ? void 0 : _a.role) !== 'admin') {
        throw new Error('unauthorized access');
    }
    const findingUser = yield user_model_1.default.findById((_b = req === null || req === void 0 ? void 0 : req.params) === null || _b === void 0 ? void 0 : _b.id);
    if (!findingUser) {
        throw new Error('user not found');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'user retrived successfully',
        data: findingUser
    });
}));
exports.getAllUserController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c;
    if (((_a = req === null || req === void 0 ? void 0 : req.user) === null || _a === void 0 ? void 0 : _a.role) !== 'admin') {
        throw new Error('unauthorized access');
    }
    const pageNumber = parseInt((_b = req === null || req === void 0 ? void 0 : req.query) === null || _b === void 0 ? void 0 : _b.page) || 1;
    const limitValue = parseInt((_c = req.query) === null || _c === void 0 ? void 0 : _c.limit) || 10;
    const skipValue = (pageNumber - 1) * limitValue;
    const queryData = {
        isDeleted: { $ne: true },
        _id: { $ne: req.user._id }
    };
    if (req.query.search) {
        const searchRegex = { $regex: req.query.search, $options: 'i' };
        queryData.$or = [
            { fullName: searchRegex },
            { email: searchRegex }
        ];
    }
    const findingUser = yield user_model_1.default.find(queryData).sort({ createdAt: -1 }).skip(skipValue).limit(limitValue);
    const totalDocument = yield user_model_1.default.find({}).countDocuments();
    if (!findingUser) {
        throw new Error('user not found');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'all user retrived successfully',
        data: findingUser,
        meta: {
            totalDocument,
            pageNumber: pageNumber,
            limitValue: limitValue
        }
    });
}));
exports.deleteUserController = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    if (((_a = req === null || req === void 0 ? void 0 : req.user) === null || _a === void 0 ? void 0 : _a.role) !== 'admin') {
        throw new Error('unauthorized access');
    }
    const findingUser = yield user_model_1.default.findByIdAndUpdate((_b = req === null || req === void 0 ? void 0 : req.params) === null || _b === void 0 ? void 0 : _b.id, { isDeleted: true }, { new: true, runValidators: true, context: 'query' });
    if (!findingUser) {
        throw new Error('faild to deleted user');
    }
    res.status(http_status_1.default.OK).json({
        success: true,
        status: http_status_1.default.OK,
        message: 'user deleted successfully',
        data: findingUser
    });
}));
