import dotenv from 'dotenv';

dotenv.config({ quiet: true });

function getEnv(key: string): string {
  const value = process.env[key];

  if (!value?.trim()) {
    throw new Error(`Missing environment variable: ${key}`);
  }

  return value;
}

export const env = Object.freeze({
  get baseURL() {
    return getEnv('BASE_URL');
  },

  get email() {
    return getEnv('DEMO_EMAIL');
  },

  get password() {
    return getEnv('DEMO_PASSWORD');
  },

 get assignment1Token() {
  return getEnv('ASSIGNMENT1_TOKEN');
},

  isCI: process.env.CI === 'true',
});
