const REQUIRED_ENV_VARS = [
  'RESEND_API_KEY',
  'EMAIL_FROM',
  'RESEND_SEGMENT_ID',
] as const;

export function validateEnv(config: Record<string, unknown>) {
  const missing = REQUIRED_ENV_VARS.filter((key) => {
    const value = config[key];
    return typeof value !== 'string' || value.trim() === '';
  });

  if (missing.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missing.join(', ')}. ` +
        'Set them in .env before starting the application.',
    );
  }

  return {
    RESEND_API_KEY: (config.RESEND_API_KEY as string).trim(),
    EMAIL_FROM: (config.EMAIL_FROM as string).trim(),
    RESEND_SEGMENT_ID: (config.RESEND_SEGMENT_ID as string).trim(),
    PORT: typeof config.PORT === 'string' ? config.PORT.trim() : '3000',
  };
}
