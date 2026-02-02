interface EnvConfig {
  API_URL: string;
  APP_NAME: string;
  APP_ENV: 'development' | 'staging' | 'production';
  DEBUG: boolean;
}

export const env: EnvConfig = {
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  APP_NAME: import.meta.env.VITE_APP_NAME || 'Enterprise App',
  APP_ENV: (import.meta.env.VITE_APP_ENV as EnvConfig['APP_ENV']) || 'development',
  DEBUG: import.meta.env.VITE_DEBUG === 'true',
};

// Validate required environment variables in production
if (env.APP_ENV === 'production') {
  const requiredVars = ['VITE_API_URL'] as const;
  for (const varName of requiredVars) {
    if (!import.meta.env[varName]) {
      console.error(`Missing required environment variable: ${varName}`);
    }
  }
}
