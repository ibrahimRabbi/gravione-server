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
exports.productModel = void 0;
const mongoose_1 = __importStar(require("mongoose"));
const sizeSchema = new mongoose_1.Schema({
    size: {
        type: String,
        required: [true, 'Size is required'],
        trim: true,
        minlength: [1, 'Size must be at least 1 character'],
        maxlength: [10, 'Size cannot exceed 10 characters'],
    },
    stock: {
        type: Number,
        required: [true, 'Stock is required'],
        min: [0, 'Stock cannot be negative'],
        validate: {
            validator: Number.isInteger,
            message: 'Stock must be an integer',
        },
    },
});
const variantSchema = new mongoose_1.Schema({
    color: {
        type: String,
        required: [true, 'Color is required'],
        trim: true,
        minlength: [2, 'Color must be at least 2 characters'],
        maxlength: [50, 'Color cannot exceed 50 characters'],
    },
    sizes: {
        type: [sizeSchema],
        required: [true, 'Sizes are required'],
        validate: {
            validator: function (sizes) {
                return sizes.length > 0;
            },
            message: 'At least one size must be provided',
        },
    },
    images: {
        type: [String],
        required: [true, 'Images are required'],
        validate: [
            {
                validator: function (images) {
                    return images.length > 0;
                },
                message: 'At least one image must be provided',
            },
            {
                validator: function (images) {
                    return images.every(img => {
                        try {
                            new URL(img);
                            return true;
                        }
                        catch (_a) {
                            return false;
                        }
                    });
                },
                message: 'All images must be valid URLs',
            },
        ],
    },
});
// Product Schema
const productSchema = new mongoose_1.Schema({
    title: {
        type: String,
        required: [true, 'Product title is required'],
        trim: true,
        minlength: [3, 'Title must be at least 3 characters'],
        maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price cannot be negative'],
        validate: {
            validator: function (price) {
                return price > 0;
            },
            message: 'Price must be greater than 0',
        },
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true,
        minlength: [10, 'Description must be at least 10 characters'],
        maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    materials: {
        type: [String],
        required: [true, 'Materials are required'],
        validate: {
            validator: function (materials) {
                return materials.length > 0 && materials.every(m => m.trim().length > 0);
            },
            message: 'At least one material must be provided and materials cannot be empty',
        },
    },
    details: {
        type: [String],
        required: [true, 'Details are required'],
        validate: {
            validator: function (details) {
                return details.length > 0 && details.every(d => d.trim().length > 0);
            },
            message: 'At least one detail must be provided and details cannot be empty',
        },
    },
    careGuide: {
        type: String,
        required: [true, 'Care guide is required'],
        trim: true,
        minlength: [10, 'Care guide must be at least 10 characters'],
        maxlength: [1000, 'Care guide cannot exceed 1000 characters'],
    },
    deliveryInfo: {
        type: String,
        required: [true, 'Delivery info is required'],
        trim: true,
        minlength: [10, 'Delivery info must be at least 10 characters'],
        maxlength: [500, 'Delivery info cannot exceed 500 characters'],
    },
    category: {
        type: String,
        required: [true, 'Category is required'],
        trim: true,
        lowercase: true,
        enum: {
            values: ['clothing', 'accessories', 'shoes', 'bags', 'jewelry', 'other'],
            message: '{VALUE} is not a valid category',
        },
    },
    subCategory: {
        type: String,
        required: [true, 'Sub-category is required'],
        trim: true,
        lowercase: true,
        minlength: [2, 'Sub-category must be at least 2 characters'],
        maxlength: [50, 'Sub-category cannot exceed 50 characters'],
    },
    variants: {
        type: [variantSchema],
        required: [true, 'Variants are required'],
        validate: {
            validator: function (variants) {
                return variants.length > 0;
            },
            message: 'At least one variant must be provided',
        },
    },
    coverImage: {
        type: String,
        required: [true, 'coverImage is required'],
        validate: {
            validator: function (coverImage) {
                try {
                    new URL(coverImage);
                    return true;
                }
                catch (_a) {
                    return false;
                }
            },
            message: 'coverImage must be a valid URL',
        },
    },
    listing: { type: String, enum: ['features', 'hot'], default: null },
}, { timestamps: true, });
// Indexes for better query performance
productSchema.index({ title: 'text', description: 'text' });
productSchema.index({ category: 1, subCategory: 1 });
productSchema.index({ price: 1 });
// Create and export the model
exports.productModel = mongoose_1.default.model('products', productSchema);
