"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const generateId = () => {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    return Array.from({ length: 8 }, () => letters[Math.floor(Math.random() * letters.length)]).join('');
};
exports.default = generateId;
