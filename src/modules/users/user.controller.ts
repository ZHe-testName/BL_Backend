import { Response, Request } from 'express'
import fs from 'fs'
import path from 'path'

export async function uploadAvatarController(req: Request, res: Response) {
  try {
    const oldAvatar = (req as any).user.avatarUrl
    const filename = (req as any).file.filename

    if (!filename) {
      return res.status(500).json({ msg: 'No file or file name' })
    }

    const newPath = `/uploads/avatars/${filename}`

    if (oldAvatar) {
      const fullPath = path.join(process.cwd(), oldAvatar.replace(/^\//, ""))

      fs.unlink(fullPath, () => {})
    }

    (req as any).user.avatarUrl = newPath

    await (req as any).user.save()

    res.json({
      status: 'success',
      avatarUrl: newPath,
    })
  } catch (error) {
    return res.status(400).json({ msg: (error as any).message || 'Uploading error' })
  }
}