import { Response, Request } from 'express'
import User from '../users/user.model'
import { generateCode } from '../../utils/generateCode'
import { generateToken } from '../../utils/generateToken'

const tempCodes: Record<string, string> = {}

export function sendCode(req: Request, res: Response): Response<any, Record<string, any>> {
  const { phone } = req.body
  const code = generateCode()

  tempCodes[phone] = code

  console.log('Test user code', code);

  return res.json({ status: 'success' })
}

export async function verifyCode(req: Request, res: Response) {
  const { phone, code } = req.body

  if (tempCodes[phone] !== code) {
    return res.status(400).json({ status: 'error', msg: 'Wrong code' })
  }

  let user = await User.findOne({ phone })

  if (!user) user = await User.create({ phone })

  const token = generateToken(user._id.toString())

  return res.json({ token, user })
}
