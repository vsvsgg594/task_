"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require("reflect-metadata");
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const http_1 = require("http");
const db_source_1 = require("./db/db.source");
const router_1 = __importDefault(require("./router"));
const cors_1 = __importDefault(require("cors"));
dotenv_1.default.config();
const app = (0, express_1.default)();
const server = (0, http_1.createServer)(app);
app.use((0, cors_1.default)({ origin: "*" }));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
console.log(router_1.default);
app.use(router_1.default);
async function initializeProject() {
    try {
        const conn = await db_source_1.AppDataSource.initialize();
        if (conn) {
            console.log("database connected");
        }
        const PORT = process.env.PORT;
        server.listen(PORT, () => { console.log(`server run at ${PORT}`); });
    }
    catch (error) {
        console.log("failed to connected server", error);
    }
}
initializeProject();
