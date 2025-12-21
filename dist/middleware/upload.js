"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.uploadAvatar = void 0;
const multer_1 = __importDefault(require("multer"));
const path_1 = __importDefault(require("path"));
const allowedTypes = ['image/png', 'image/webp', 'image/jpeg'];
function makeUploader(folder) {
    const storage = multer_1.default.diskStorage({
        destination: (req, file, cb) => {
            cb(null, `uploads/${folder}`);
        },
        filename: (req, file, cb) => {
            const ext = path_1.default.extname(file.originalname);
            const unique = Date.now() + '-' + Math.round(Math.random() * 1e9);
            cb(null, unique + ext);
        }
    });
    const fileFilter = (req, file, cb) => {
        if (!allowedTypes.includes(file.mimetype)) {
            return cb(new Error('Wrong file format'));
        }
        cb(null, true);
    };
    return (0, multer_1.default)({
        storage,
        fileFilter,
        limits: { fileSize: 5 * 1024 * 1024 }
    });
}
exports.uploadAvatar = makeUploader('avatars');
