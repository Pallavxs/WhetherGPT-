import 'dotenv/config';

const VALID_ENVS = ['development', 'production', 'test'];

const port = Number(process.env.PORT || 5000);
const nodeEnv = process.env.NODE_ENV || 'development';
const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';

if (!Number.isInteger(port) || port <= 0) {
  console.error('Invalid PORT configuration');
  process.exit(1);
}

if (!VALID_ENVS.includes(nodeEnv)) {
  console.error(`Invalid NODE_ENV: ${nodeEnv}`);
  process.exit(1);
}

try {
  for (const origin of clientUrl.split(',')) {
    new URL(origin.trim());
  }
} catch {
  console.error(`Invalid CLIENT_URL: ${clientUrl}`);
  process.exit(1);
}

const optional = (key) => process.env[key]?.trim() || undefined;

export const env = {
  PORT: port,
  NODE_ENV: nodeEnv,
  CLIENT_URL: clientUrl,
  MONGO_URI: optional('MONGO_URI'),
  JWT_SECRET: optional('JWT_SECRET'),
  JWT_EXPIRES_IN: optional('JWT_EXPIRES_IN') || '7d',
  GEMINI_API_KEY: optional('GEMINI_API_KEY'),
  GEMINI_MODEL: optional('GEMINI_MODEL') || 'gemini-3.5-flash-lite',
  REDIS_URL: optional('REDIS_URL'),
  FIREBASE_PROJECT_ID: optional('FIREBASE_PROJECT_ID'),
  FIREBASE_CLIENT_EMAIL: optional('FIREBASE_CLIENT_EMAIL'),
  FIREBASE_PRIVATE_KEY: optional('FIREBASE_PRIVATE_KEY'),
  integrations: {
    redis: optional('REDIS_URL') ? 'configured' : 'not_configured',
    gemini: optional('GEMINI_API_KEY') ? 'configured' : 'not_configured',
    firebase:
      optional('FIREBASE_PROJECT_ID') &&
      optional('FIREBASE_CLIENT_EMAIL') &&
      optional('FIREBASE_PRIVATE_KEY')
        ? 'configured'
        : 'not_configured',
  },
};
