"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getMyOrders = getMyOrders;
exports.createOrder = createOrder;
exports.updateOrder = updateOrder;
exports.deleteOrder = deleteOrder;
const order_model_1 = __importDefault(require("./order.model"));
async function getMyOrders(req, res) {
    try {
        const user = req.user;
        const orders = await order_model_1.default.find({ customer: user._id });
        return res.json({ orders });
    }
    catch (error) {
        return res.status(500).json({ msg: 'Searching orders error' });
    }
}
async function createOrder(req, res) {
    if (!req.body)
        return res.status(401).json({ msg: 'Request body required' });
    try {
        const user = req.user;
        const order = await order_model_1.default.create({
            customer: user._id,
            ...req.body,
        });
        return res.json({ order });
    }
    catch (error) {
        console.log('Creation order error', error);
        return res.status(500).json({ msg: 'Creation order error' });
    }
}
async function updateOrder(req, res) {
    if (!req.body)
        return res.status(401).json({ msg: 'Request body required' });
    console.log('USER ORDER UPDATING', req.params.id);
    try {
        const orderId = req.params.id;
        const updated = await order_model_1.default.findByIdAndUpdate(orderId, req.body, { new: true });
        return res.json({ updated });
    }
    catch (error) {
        console.log('Updating order error', error);
        return res.status(500).json({ msg: 'Updating order error' });
    }
}
async function deleteOrder(req, res) {
    try {
        const orderId = req.params.id;
        await order_model_1.default.findByIdAndDelete(orderId);
        return res.json({ status: 'success' });
    }
    catch (error) {
        console.log('Deleting order error', error);
        return res.status(500).json({ msg: 'Deleting order error' });
    }
}
