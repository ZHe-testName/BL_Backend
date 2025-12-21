import express from 'express'
import dotenv from 'dotenv'
import authRoutes from './modules/auth/auth.routes'
import orderRoutes from './modules/orders/order.routes'
import profileRoutes from './modules/profile/profile.routes'

dotenv.config()

const app = express()

app.use(express.json())

//Routes
app.use('/auth', authRoutes)
app.use('/orders', orderRoutes)
app.use('/profile', profileRoutes)

// Static
app.use('/uploads', express.static('uploads'))

export default app