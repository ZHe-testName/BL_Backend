import { Router } from 'express'
import { getMyOrders, createOrder, updateOrder, deleteOrder } from './order.controller'
import { authMiddleware } from '../../middleware/authMiddleware'
import roleMiddleware from '../../middleware/roleMiddleware'

const router = Router()

router.use(authMiddleware)

router.get('/', roleMiddleware(['client', 'driver']), getMyOrders)
router.post('/', roleMiddleware(['client']), createOrder)
router.patch('/:id', roleMiddleware(['client']), updateOrder)
router.delete('/:id', roleMiddleware(['client']), deleteOrder)

export default router
