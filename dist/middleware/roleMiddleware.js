"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = (roles) => {
    return (req, res, next) => {
        const user = req.user;
        if (!roles.includes(user.role)) {
            return res.status(401).json({ msg: 'Access denied: insufficient role"' });
        }
        next();
    };
};
