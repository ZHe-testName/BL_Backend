"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = authMiddleware;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_model_1 = __importDefault(require("../modules/users/user.model"));
async function authMiddleware(req, res, next) {
    const authToken = req.headers.authorization;
    if (!authToken || !authToken.startsWith('Bearer ')) {
        return res.status(401).json({ msg: 'Token not found' });
    }
    const token = authToken.split(' ')[1];
    try {
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET);
        const user = await user_model_1.default.findById(decoded.id);
        if (!user)
            return res.status(401).json({ msg: 'User not found' });
        req.user = user;
        next();
    }
    catch (error) {
        return res.status(401).json({ msg: 'Wrong token' });
    }
}
