import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'
import User from '../modules/users/user.model'

interface JwtPayload {
  id: string
}

export async function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const authToken = req.headers.authorization

  if (!authToken || !authToken.startsWith('Bearer ')) {
    return res.status(401).json({ msg: 'Token not found' })
  }

  const token = authToken.split(' ')[1]

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload
    const user = await User.findById(decoded.id)

    if (!user) return res.status(401).json({ msg: 'User not found' });

    (req as any).user = user

    next()
  } catch (error) {
    return res.status(401).json({ msg: 'Wrong token' })
  }
}
