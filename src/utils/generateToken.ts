import jwt from 'jsonwebtoken'
import { Role } from '../modules/users/user.types'

interface Options {
  id: string
  role: Role
}

export function generateToken(id: string): string {
  return jwt.sign({ id }, process.env.JWT_SECRET as string, {
    expiresIn: '30d'
  })
}