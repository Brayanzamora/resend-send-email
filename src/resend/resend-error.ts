import {
  BadGatewayException,
  BadRequestException,
  ForbiddenException,
  Logger,
} from '@nestjs/common';

export interface ResendApiError {
  message: string;
  statusCode: number | null;
  name: string;
}

const FORBIDDEN_CODES = new Set([
  'missing_api_key',
  'restricted_api_key',
  'invalid_api_key',
  'invalid_access',
  'security_error',
]);

export function throwResendError(
  logger: Logger,
  context: string,
  error: ResendApiError,
): never {
  const message = redactSecrets(error.message);

  logger.error(
    `${context} failed (${error.name}, status ${error.statusCode ?? 'unknown'}): ${message}`,
  );

  if (
    FORBIDDEN_CODES.has(error.name) ||
    error.statusCode === 401 ||
    error.statusCode === 403
  ) {
    throw new ForbiddenException(message);
  }

  if (error.statusCode !== null && error.statusCode >= 500) {
    throw new BadGatewayException(message);
  }

  if (error.statusCode === null || error.name === 'internal_server_error') {
    throw new BadGatewayException(
      message || 'The email provider request failed',
    );
  }

  throw new BadRequestException(message);
}

function redactSecrets(value: string): string {
  return value.replace(/re_[A-Za-z0-9]+/g, '[redacted]');
}
