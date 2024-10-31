import express from 'express'
import cookieParser from 'cookie-parser'
import path from 'path'
import helmet from 'helmet'
import compression from 'compression'
import { config } from 'dotenv'
config()

import { fileURLToPath } from 'url'
import route from '#routes/index.js'

import { connectDB, closeDB } from '#config/db.conf.js'

import logger from '#helper/logger.js'

import { limiter } from '#helper/security.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

app.use(compression())
app.use(helmet())
app.use(limiter)

app.use(logger)
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())

app.use(express.static(path.join(__dirname, 'public')))

app.use('/', route)

const port = process.env.PORT || 3000

let server
/**
 * Start the express server. If the environment is not test,
 * connect to the database before starting the server.
 * @function startServer
 * @async
 * @returns {Promise<void>}
 */
const startServer = async () => {
  try {
    if (process.env.NODE_ENV != 'test') {
      connectDB(process.env.MONGODB_URL)
    }

    server = app.listen(port, () =>
      console.log('Server is listening on port ' + port)
    )
  } catch (error) {
    console.log(error)
  }
}

/**
 * Shutdown the server. If the environment is not test,
 * close the server, log a message, close the database
 * connection, and exit with a status code of 0. If the
 * database connection cannot be closed in 10 seconds,
 * log an error and exit with a status code of 1.
 * @param {string} signal - The signal that caused the shutdown.
 * @returns {void}
 */
const shutDown = (signal) => {
  if (process.env.NODE_ENV == 'test') {
    server.close()
  } else {
    console.log('Received kill signal ' + signal + ', shutting down gracefully')
    setTimeout(() => {
      console.error(
        'Could not close connections in time, forcefully shutting down'
      )
      process.exit(1)
    }, 5000)

    server.close(() => {
      console.log('closing connection...')
      const fns = [closeDB]
      fns.forEach(async (fn) => {
        try {
          await fn()
        } catch (error) {
          console.error(error)
        }
      })
      console.log('all connection closed')
      process.exit(0)
    })
  }
}

process.on('SIGINT', shutDown)
process.on('SIGTERM', shutDown)

startServer()

export { app, shutDown }
