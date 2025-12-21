import { Response, Request } from 'express'
import Order from './order.model'

export async function getMyOrders(req: Request, res: Response): Promise<Response<any, Record<string, any>>> {
  try {
    const user = (req as any).user
    const orders = await Order.find({ customer: user._id })

    return res.json({ orders })
  } catch (error) {
    return res.status(500).json({ msg: 'Searching orders error' })
  }
}

export async function createOrder(req: Request, res: Response): Promise<Response<any, Record<string, any>>> {
  if (!req.body) return res.status(401).json({ msg: 'Request body required' })

  try {
    const user = (req as any).user
    const order = await Order.create({ 
      customer: user._id,
      ...req.body,
    })

    return res.json({ order })
  } catch (error) {
    console.log('Creation order error', error);

    return res.status(500).json({ msg: 'Creation order error' })
  }
}

export async function updateOrder(req: Request, res: Response): Promise<Response<any, Record<string, any>>> {
  if (!req.body) return res.status(401).json({ msg: 'Request body required' })

  console.log('USER ORDER UPDATING', req.params.id);
  try {
    const orderId = req.params.id

    const updated = await Order.findByIdAndUpdate(
      orderId,
      req.body,
      { new: true }
    )

    return res.json({ updated })
  } catch (error) {
    console.log('Updating order error', error);

    return res.status(500).json({ msg: 'Updating order error' })
  }
}

export async function deleteOrder(req: Request, res: Response): Promise<Response<any, Record<string, any>>> {
  try {
    const orderId = req.params.id

    await Order.findByIdAndDelete(orderId)

    return res.json({ status: 'success' })
  } catch (error) {
    console.log('Deleting order error', error);

    return res.status(500).json({ msg: 'Deleting order error' })
  }
}
