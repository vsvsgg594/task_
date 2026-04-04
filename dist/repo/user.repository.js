"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRepository = void 0;
const db_source_1 = require("../db/db.source");
const user_model_1 = require("../models/user.model");
exports.userRepository = db_source_1.AppDataSource.getRepository(user_model_1.User);
