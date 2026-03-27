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
exports.deleteCategoryServices = exports.updateCategoryServices = exports.getSingleCategoryServices = exports.getAllCategoryServices = exports.createCategoryServices = void 0;
const category_model_1 = __importDefault(require("./category.model"));
const createCategoryServices = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const creating = yield category_model_1.default.create(payload);
    if (!creating) {
        throw new Error('faild to create category');
    }
    return creating;
});
exports.createCategoryServices = createCategoryServices;
const getAllCategoryServices = () => __awaiter(void 0, void 0, void 0, function* () {
    const categories = yield category_model_1.default.find().sort({ createdAt: -1 });
    return categories;
});
exports.getAllCategoryServices = getAllCategoryServices;
const getSingleCategoryServices = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const category = yield category_model_1.default.findById(id);
    return category;
});
exports.getSingleCategoryServices = getSingleCategoryServices;
const updateCategoryServices = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const category = yield category_model_1.default.findByIdAndUpdate(id, payload, { new: true, runValidators: true, context: 'query' });
    return category;
});
exports.updateCategoryServices = updateCategoryServices;
const deleteCategoryServices = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const category = yield category_model_1.default.findByIdAndUpdate(id, { isDeleted: true }, { new: true, runValidators: true, context: 'query' });
    return category;
});
exports.deleteCategoryServices = deleteCategoryServices;
