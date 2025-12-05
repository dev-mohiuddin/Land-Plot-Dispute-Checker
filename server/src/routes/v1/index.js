/**
 * API v1 Routes Index
 * Central routing configuration for all API endpoints
 */

import express from 'express'

// Import route modules
import utilsRoute from './utilsRoute.js'
import authRoute from './authRoute.js'
import landRoute from './landRoute.js'
import userRoute from './userRoute.js'

const router = express.Router()

/**
 * Mount route modules
 */
router.use('/auth', authRoute)
router.use('/land', landRoute)
router.use('/users', userRoute)
router.use('/', utilsRoute)

export default router
