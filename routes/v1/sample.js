/**
 * Sample route with middleware for user verification
 */

import app from 'express'
const router = app.Router()

import sampleController from '#controllers/sampleController.js'

// import { useraccess } from '#middlewares/verify.js'

// useraccess(router)

router.get('/', sampleController.getAll)

router.get('/users', sampleController.getUsers)

router.post('/users', sampleController.createUser)

export default router
