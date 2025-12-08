import { Router } from 'express'
import { verifyCode, sendCode } from './auth.controller'

const router = Router()

router.post('/send-code', sendCode)
router.post('/verify-code', verifyCode)

export default router
