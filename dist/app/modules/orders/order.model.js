"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = void 0;
const mongoose_1 = require("mongoose");
const itemSchema = new mongoose_1.Schema({
    productId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "products",
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    size: {
        type: String,
        required: true
    },
    color: {
        type: String,
        required: true
    }
});
const noteSchema = new mongoose_1.Schema({
    message: {
        type: String,
        required: true
    },
    date: {
        type: String,
        required: true
    },
    time: {
        type: String,
        required: true
    }
});
const orderSchema = new mongoose_1.Schema({
    userId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "users",
        required: true
    },
    orderId: {
        type: String,
        required: true,
        unique: true
    },
    items: {
        type: [itemSchema],
        required: true
    },
    totalItems: {
        type: Number,
        required: true
    },
    deliverDetails: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "shippingAddresses",
        required: true
    },
    shippingCharge: {
        type: Number,
        required: true
    },
    totalAmount: {
        type: Number,
        required: true
    },
    paymentStatus: {
        type: String,
        enum: ["paid", "unpaid"],
        default: "unpaid"
    },
    orderStatus: {
        type: String,
        enum: ["pending", "confirmed", "in-transit", "delivered", "on-hold", "cancelled"],
        default: "pending"
    },
    notes: {
        type: [noteSchema],
        default: []
    }
}, { timestamps: true });
exports.Order = (0, mongoose_1.model)("orders", orderSchema);
