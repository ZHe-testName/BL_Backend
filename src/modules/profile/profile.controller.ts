import { Response, Request } from 'express'
import User from '../users/user.model'

export async function getMyProfile(req: Request, res: Response) {
  try {
    const user = (req as any).user
    const profile = await User.findById(user._id).select('-__v')

    return res.json(profile)
  } catch (error) {
    console.log('Get profile error :', error);

    return res.status(500).json({ msg: 'Get profile error' })
  }
}

export async function updateMyProfile(req: Request, res: Response) {
  if (!req.body) return res.status(401).json({ msg: 'Request body required' })

  try {
    const user = (req as any).user
    const updated = await User.findByIdAndUpdate(
      user._id,
      {
        name: req.body.name || '',
        gender: req.body.gender || '',
      },
      { new: true }
    ).select('-__v')

    return res.json(updated)
  } catch (error) {
    console.log('Updating profile error :', error);

    return res.status(500).json({ msg: 'Updating profile error' })
  }
}