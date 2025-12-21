"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendCode = sendCode;
exports.verifyCode = verifyCode;
const user_model_1 = __importDefault(require("../users/user.model"));
const generateToken_1 = require("../../utils/generateToken");
const tempCodes = {};
function sendCode(req, res) {
    if (!req.body)
        return res.status(401).json({ msg: 'Request body required' });
    const { phone } = req.body;
    const code = '1111'; // generateCode()
    tempCodes[phone] = code;
    console.log('Test user code', code);
    return res.json({ status: 'success' });
}
async function verifyCode(req, res) {
    if (!req.body)
        return res.status(401).json({ msg: 'Request body required' });
    const { phone, code } = req.body;
    if (tempCodes[phone] !== code) {
        return res.status(400).json({ status: 'error', msg: 'Wrong code' });
    }
    let user = await user_model_1.default.findOne({ phone });
    if (!user)
        user = await user_model_1.default.create({ phone });
    const token = (0, generateToken_1.generateToken)(user._id.toString());
    delete tempCodes[phone];
    return res.json({ token, user });
}
