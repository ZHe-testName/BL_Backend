"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadAvatarController = uploadAvatarController;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
async function uploadAvatarController(req, res) {
    try {
        const oldAvatar = req.user.avatarUrl;
        const filename = req.file.filename;
        if (!filename) {
            return res.status(500).json({ msg: 'No file or file name' });
        }
        const newPath = `/uploads/avatars/${filename}`;
        if (oldAvatar) {
            const fullPath = path_1.default.join(process.cwd(), oldAvatar.replace(/^\//, ""));
            fs_1.default.unlink(fullPath, () => { });
        }
        req.user.avatarUrl = newPath;
        await req.user.save();
        res.json({
            status: 'success',
            avatarUrl: newPath,
        });
    }
    catch (error) {
        return res.status(400).json({ msg: error.message || 'Uploading error' });
    }
}
