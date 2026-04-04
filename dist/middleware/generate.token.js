"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyToken = exports.generateAccessToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const ACCESS_TOKEN = process.env.ACCESS_TOKEN;
const generateAccessToken = (paylaod) => {
    return jsonwebtoken_1.default.sign(paylaod, ACCESS_TOKEN, { expiresIn: "24h" });
};
exports.generateAccessToken = generateAccessToken;
const verifyToken = (token) => {
    return jsonwebtoken_1.default.verify(token, ACCESS_TOKEN);
};
exports.verifyToken = verifyToken;
