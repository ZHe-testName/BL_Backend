"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMyProfile = getMyProfile;
exports.updateMyProfile = updateMyProfile;
const user_model_1 = __importDefault(require("../users/user.model"));
async function getMyProfile(req, res) {
    try {
        const user = req.user;
        const profile = await user_model_1.default.findById(user._id).select('-__v');
        return res.json(profile);
    }
    catch (error) {
        console.log('Get profile error :', error);
        return res.status(500).json({ msg: 'Get profile error' });
    }
}
async function updateMyProfile(req, res) {
    if (!req.body)
        return res.status(401).json({ msg: 'Request body required' });
    try {
        const user = req.user;
        const updated = await user_model_1.default.findByIdAndUpdate(user._id, {
            name: req.body.name || '',
            gender: req.body.gender || '',
        }, { new: true }).select('-__v');
        return res.json(updated);
    }
    catch (error) {
        console.log('Updating profile error :', error);
        return res.status(500).json({ msg: 'Updating profile error' });
    }
}
