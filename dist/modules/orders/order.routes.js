"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const order_controller_1 = require("./order.controller");
const authMiddleware_1 = require("../../middleware/authMiddleware");
const roleMiddleware_1 = __importDefault(require("../../middleware/roleMiddleware"));
const router = (0, express_1.Router)();
router.use(authMiddleware_1.authMiddleware);
router.get('/', (0, roleMiddleware_1.default)(['client', 'driver']), order_controller_1.getMyOrders);
router.post('/', (0, roleMiddleware_1.default)(['client']), order_controller_1.createOrder);
router.patch('/:id', (0, roleMiddleware_1.default)(['client']), order_controller_1.updateOrder);
router.delete('/:id', (0, roleMiddleware_1.default)(['client']), order_controller_1.deleteOrder);
exports.default = router;
