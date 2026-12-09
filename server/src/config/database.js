import mongoose from 'mongoose';
import { env } from './env.js';

const READY_STATE = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

export async function connectDatabase() {
  if (!env.MONGO_URI) {
    console.warn('[DB] MONGO_URI not configured; starting without database');
    return;
  }

  if (mongoose.connection.listenerCount('error') === 0) {
    mongoose.connection.on('error', (err) => {
      console.error('[DB] Connection error:', err.message);
    });
    mongoose.connection.on('disconnected', () => {
      console.warn('[DB] Disconnected from MongoDB');
    });
  }

  try {
    await mongoose.connect(env.MONGO_URI, { serverSelectionTimeoutMS: 5000 });
    console.log('[DB] Connected to MongoDB Atlas');
  } catch (err) {
    console.error('[DB] Initial connection failed:', err.message);
  }
}

export function getDatabaseHealth() {
  if (!env.MONGO_URI) {
    return { status: 'not_configured', readyState: 0 };
  }

  const readyState = mongoose.connection.readyState;
  return {
    status: READY_STATE[readyState] ?? 'disconnected',
    readyState,
  };
}

export async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.connection.close();
  }
}
