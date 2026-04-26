"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRoute = void 0;
const express_1 = require("express");
const user_controller_1 = require("./user.controller");
const authentication_1 = require("../../middleware/authentication");
exports.userRoute = (0, express_1.Router)();
// userRoute.post('/create-user', createUserController)
exports.userRoute.post('/create-user', user_controller_1.createUserForStartBusinessController);
exports.userRoute.post('/verify-sign-up', user_controller_1.verifySignUpController);
exports.userRoute.patch('/saved-products', authentication_1.authentication, user_controller_1.savedProductsController);
exports.userRoute.patch('/remove-saved-products', authentication_1.authentication, user_controller_1.removeSavedProductController);
exports.userRoute.get('/get-saved-products', authentication_1.authentication, user_controller_1.getSavedProductController);
exports.userRoute.get('/get-single-user/:id', authentication_1.authentication, user_controller_1.getSingleUserController);
exports.userRoute.get('/get-all-user', authentication_1.authentication, user_controller_1.getAllUserController);
exports.userRoute.patch('/delete-user/:id', authentication_1.authentication, user_controller_1.deleteUserController);
