/**
 * Socket.IO connection handling logic
 * This function sets up all socket events and listeners
 * @param {import('socket.io').Server} io - Socket.IO server instance
 * @param {import('#utils/loggerUtil.js').logger} logger - Winston logger instance
 */
const socketManager = (io, logger) => {
  io.on('connection', (socket) => {
    logger.info(`👤 Client connected: ${socket.id}`);
    // You can add more custom socket event handlers here
    socket.on('disconnect', (reason) => {
      logger.info(`👤 Client disconnected: ${socket.id}, Reason: ${reason}`);
    });
  });
};

export default socketManager;