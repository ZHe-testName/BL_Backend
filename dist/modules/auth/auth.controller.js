"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendCode = sendCode;
exports.verifyCode = verifyCode;
const user_model_1 = __importDefault(require("../users/user.model"));
const generateCode_1 = require("../../utils/generateCode");
const generateToken_1 = require("../../utils/generateToken");
const tempCodes = {};
function sendCode(req, res) {
    const { phone } = req.body;
    const code = (0, generateCode_1.generateCode)();
    tempCodes[phone] = code;
    console.log('Test user code', code);
    return res.json({ status: 'success' });
}
async function verifyCode(req, res) {
    const { phone, code } = req.body;
    if (tempCodes[phone] !== code) {
        return res.status(400).json({ status: 'error', msg: 'Wrong code' });
    }
    let user = await user_model_1.default.findOne({ phone });
    if (!user)
        user = await user_model_1.default.create({ phone });
    const token = (0, generateToken_1.generateToken)(user._id.toString());
    return res.json({ token, user });
}
