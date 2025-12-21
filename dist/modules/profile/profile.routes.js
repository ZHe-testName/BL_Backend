"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const profile_controller_1 = require("./profile.controller");
const authMiddleware_1 = require("../../middleware/authMiddleware");
const roleMiddleware_1 = __importDefault(require("../../middleware/roleMiddleware"));
const upload_1 = require("../../middleware/upload");
const user_controller_1 = require("../users/user.controller");
const router = (0, express_1.Router)();
router.use(authMiddleware_1.authMiddleware);
router.get('/my', (0, roleMiddleware_1.default)(['client', 'driver']), profile_controller_1.getMyProfile);
router.patch('/my', (0, roleMiddleware_1.default)(['client', 'driver']), profile_controller_1.updateMyProfile);
router.post('/my/avatar', (0, roleMiddleware_1.default)(['client', 'driver']), upload_1.uploadAvatar.single('avatar'), user_controller_1.uploadAvatarController);
exports.default = router;
