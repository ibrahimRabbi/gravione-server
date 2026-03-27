"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.shippingModel = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const Data_1 = require("../../utils/Data");
const shippingAddressSchema = new mongoose_1.Schema({
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        required: [true, 'User ID is required'],
        ref: 'users',
    },
    fullName: {
        type: String,
        required: [true, 'Full name is required'],
        trim: true,
        minlength: [3, 'Name must be at least 3 characters'],
        maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    phoneNumber: {
        type: String,
        required: [true, 'Phone number is required'],
        trim: true,
        validate: {
            validator: function (number) {
                // Bangladeshi phone number validation
                // Supports formats: +8801XXXXXXXXX, 8801XXXXXXXXX, 01XXXXXXXXX, 1XXXXXXXXX
                const bangladeshiPhoneRegex = /^(?:\+88|88)?01[3-9]\d{8}$/;
                return bangladeshiPhoneRegex.test(number);
            },
            message: 'Please provide a valid Bangladeshi phone number (e.g., +8801XXXXXXXXX, 01XXXXXXXXX)',
        },
    },
    district: {
        type: String,
        required: [true, 'District is required'],
        enum: {
            values: Data_1.districts,
            message: `VALUE is not valid district name`
        }
    },
    address: {
        type: String,
        required: [true, 'Address is required'],
        trim: true,
        minlength: [10, 'Address must be at least 10 characters'],
        maxlength: [500, 'Address cannot exceed 500 characters'],
    },
    additionalInstruction: {
        type: String,
        trim: true,
        maxlength: [500, 'Additional information cannot exceed 500 characters'],
        default: '',
    },
}, { timestamps: true });
// Index for better query performance
shippingAddressSchema.index({ userId: 1 });
// Create and export the model
exports.shippingModel = mongoose_1.default.model('shippingAddresses', shippingAddressSchema);
