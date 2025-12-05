#!/usr/bin/env node

import 'dotenv/config'
import { createServer } from 'http'
import { Server as SocketIOServer } from 'socket.io'
import app from './src/app.js'
import { logger } from '#utils/loggerUtil.js'
import { connectDB } from '#config/db.js'
import mongoose from 'mongoose'
import socketManager from './src/socket/socketManager.js'

const normalizePort = val => {
  const port = parseInt(val, 10)
  if (isNaN(port)) return val
  if (port >= 0) return port
  return false
}

const port = normalizePort(process.env.PORT || '5000')
app.set('port', port)

const server = createServer(app)
const io = new SocketIOServer(server, {
  cors: {
    origin: process.env.FRONTEND_URL || true,
    credentials: true
  },
  transports: ['polling', 'websocket']
})
app.set('io', io)
socketManager(io, logger)

const onError = error => {
  if (error.syscall !== 'listen') throw error
  const bind = typeof port === 'string' ? 'Pipe ' + port : 'Port ' + port
  switch (error.code) {
    case 'EACCES':
      logger.error(`${bind} requires elevated privileges`)
      process.exit(1)
      break
    case 'EADDRINUSE':
      logger.error(`${bind} is already in use`)
      process.exit(1)
      break
    default:
      throw error
  }
}

const onListening = () => {
  const addr = server.address()
  const bind = typeof addr === 'string' ? 'pipe ' + addr : 'port ' + addr.port
  logger.info(`🚀 Server is running on ${bind}`)
  logger.info(`📊 Environment: ${process.env.NODE_ENV || 'development'}`)
  logger.info(`🔗 Health Check: http://localhost:${addr.port}/api/v1/health`)
  if (process.env.NODE_ENV === 'development') {
    logger.info(
      `🔧 API Documentation: http://localhost:${addr.port}/api/v1/docs`
    )
  }
}

const gracefulShutdown = async signal => {
  logger.info(`📡 Received ${signal}. Starting graceful shutdown...`)
  server.close(async () => {
    logger.info('🔄 HTTP server closed')
    try {
      if (io) {
        io.close()
        logger.info('🔌 Socket.IO server closed')
      }
      await mongoose.connection.close()
      logger.info('🗃️ Database connection closed')
      logger.info('✅ Graceful shutdown completed')
      process.exit(0)
    } catch (error) {
      logger.error('❌ Error during shutdown:', error)
      process.exit(1)
    }
  })
  setTimeout(() => {
    logger.error('⏰ Forced shutdown due to timeout')
    process.exit(1)
  }, 10000)
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'))
process.on('SIGINT', () => gracefulShutdown('SIGINT'))
process.on('uncaughtException', error => {
  logger.error('🚨 Uncaught Exception:', error)
  gracefulShutdown('UNCAUGHT_EXCEPTION')
})
process.on('unhandledRejection', (reason, promise) => {
  logger.error('🚨 Unhandled Rejection at:', promise, 'reason:', reason)
  gracefulShutdown('UNHANDLED_REJECTION')
})

// Connect to database BEFORE starting server
try {
  await connectDB()
  server.listen(port)
  server.on('error', onError)
  server.on('listening', onListening)
} catch (err) {
  logger.error('❌ Failed to connect to database. Server not started.', err)
  process.exit(1)
}

export { server, io }
