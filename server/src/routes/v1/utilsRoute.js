import express from 'express';
import mongoose from 'mongoose';
import os from 'os';
import v8 from 'v8';
import si from 'systeminformation';
import catchAsync from '#utils/catchAsyncUtil.js';

const router = express.Router();

// Advanced Production-Grade Health Check Endpoint
router.get('/health', catchAsync(async (req, res) => {
  const dbStates = ['Disconnected', 'Connected', 'Connecting', 'Disconnecting'];
  const dbState = dbStates[mongoose.connection.readyState] || 'Unknown';
  let dbPing = null;
  try {
    const start = Date.now();
    await mongoose.connection.db.admin().ping();
    dbPing = Date.now() - start;
  } catch (err) {
    dbPing = null;
  }

  let disk = {};
  try {
    const disks = await si.fsSize();
    const rootDisk = disks.find(d => d.mount === '/' || d.mount === 'C:' || d.mount === os.homedir().slice(0, 2));
    disk = rootDisk ? {
      mount: rootDisk.mount,
      total: rootDisk.size,
      used: rootDisk.used,
      available: rootDisk.size - rootDisk.used,
      usage: rootDisk.use,
    } : {};
  } catch (err) {
    disk = { error: 'Disk info unavailable' };
  }

  const heapStats = v8.getHeapStatistics();
  const memoryUsage = process.memoryUsage();

  let eventLoopLag = null;
  try {
    const start = process.hrtime.bigint();
    await new Promise(resolve => setTimeout(resolve, 10));
    const end = process.hrtime.bigint();
    eventLoopLag = Number(end - start) / 1e6 - 10;
  } catch (err) {
    eventLoopLag = null;
  }

  let cpu = {}, mem = {}, gpu = {}, sys = {};
  try {
    [cpu, mem, gpu, sys] = await Promise.all([
      si.cpu(),
      si.mem(),
      si.graphics(),
      si.system()
    ]);
  } catch (err) {
    cpu = { error: 'CPU info unavailable' };
    mem = { error: 'Memory info unavailable' };
    gpu = { error: 'GPU info unavailable' };
    sys = { error: 'System info unavailable' };
  }

  res.success({
    message: 'LandCheck API Health Report',
    data: {
      server: {
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development',
        version: process.env.npm_package_version || '1.0.0',
        node: process.version,
        pid: process.pid,
        platform: process.platform,
        uptime: process.uptime(),
        eventLoopLag,
      },
      database: {
        state: dbState,
        ping: dbPing,
        host: mongoose.connection.host,
        name: mongoose.connection.name,
      },
      process: {
        heap: heapStats,
        memory: {
          rss: memoryUsage.rss,
          heapTotal: memoryUsage.heapTotal,
          heapUsed: memoryUsage.heapUsed,
          external: memoryUsage.external,
        },
        activeHandles: process._getActiveHandles().length,
        activeRequests: process._getActiveRequests().length,
      },
      system: {
        cpu,
        memory: mem,
        gpu,
        disk,
        sys,
        os: {
          arch: os.arch(),
          type: os.type(),
          release: os.release(),
          hostname: os.hostname(),
        },
      },
    },
  });
}));

// API Documentation (Development only)
router.get('/docs', (req, res) => {
  res.success({
    message: 'LandCheck API Documentation',
    data: {
      baseUrl: `${req.protocol}://${req.get('host')}/api/v1`,
      endpoints: {
        health: 'GET /api/v1/utils/health',
        auth: {
          register: 'POST /api/v1/auth/register',
          login: 'POST /api/v1/auth/login',
          logout: 'POST /api/v1/auth/logout',
          profile: 'GET /api/v1/auth/profile',
        },
        land: {
          search: 'POST /api/v1/land/search',
          history: 'GET /api/v1/land/history',
          disputes: 'GET /api/v1/land/disputes',
        },
      },
      documentation: 'For detailed API documentation, please refer to the README.md file.',
    },
  });
});

// Root endpoint
router.get('/', (req, res) => {
  res.success({
    message: 'Welcome to LandCheck API! 🏡',
    data: {
      description: 'Bangladesh Land & Dispute Validator',
      version: process.env.npm_package_version || '1.0.0',
      documentation: `${req.protocol}://${req.get('host')}/api/v1/utils/docs`,
      healthCheck: `${req.protocol}://${req.get('host')}/api/v1/utils/health`,
    },
  });
});

export default router;
