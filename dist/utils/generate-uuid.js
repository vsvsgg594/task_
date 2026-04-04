"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateuuId = generateuuId;
function generateuuId() {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < 6; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}
