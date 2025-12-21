import { Request, Response, NextFunction } from 'express'
import { Role } from '../modules/users/user.types'

export default (roles: Role[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user

    if (!roles.includes(user.role)) {
      return res.status(401).json({ msg: 'Access denied: insufficient role"' })
    }

    next()
  }
}