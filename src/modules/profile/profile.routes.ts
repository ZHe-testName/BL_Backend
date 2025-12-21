import { Router } from 'express'
import { getMyProfile, updateMyProfile } from './profile.controller'
import { authMiddleware } from '../../middleware/authMiddleware'
import roleMiddleware from '../../middleware/roleMiddleware'
import { uploadAvatar } from '../../middleware/upload'
import { uploadAvatarController } from '../users/user.controller'

const router = Router()

router.use(authMiddleware)

router.get('/my', roleMiddleware(['client', 'driver']), getMyProfile)
router.patch('/my', roleMiddleware(['client', 'driver']), updateMyProfile)
router.post(
  '/my/avatar',
  roleMiddleware(['client', 'driver']),
  uploadAvatar.single('avatar'),
  uploadAvatarController
)

export default router
