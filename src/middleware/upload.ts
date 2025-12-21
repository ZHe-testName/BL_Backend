import multer from 'multer'
import path from 'path'
import fs from 'fs'

export type FolderNames = 'avatars'

const allowedTypes = ['image/png', 'image/webp', 'image/jpeg']

function makeUploader(folder: FolderNames) {
  const storage = multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, `uploads/${folder}`)
    },
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname)
      const unique = Date.now() + '-' + Math.round(Math.random() * 1e9)

      cb(null, unique + ext)
    }
  })

  const fileFilter = (req: any, file: Express.Multer.File, cb: (error: Error | null, success?: boolean) => void) => {
    if (!allowedTypes.includes(file.mimetype)) {
      return cb(new Error('Wrong file format'))
    }

    cb(null, true)
  }

  return multer({
    storage,
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 }
  })
}

export const uploadAvatar = makeUploader('avatars')