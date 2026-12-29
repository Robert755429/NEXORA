import { sendError } from '../utils/apiResponse.js';
import { logger } from '../utils/logger.js';

export function notFoundHandler(req, res) {
  return sendError(res, `Endpoint non trovato: ${req.method} ${req.originalUrl}`, 404);
}

export function errorHandler(err, req, res, next) {
  logger.error(err.message || 'Unhandled error', err.stack || '');
  const status = err.statusCode || 500;
  return sendError(res, err.message || 'Errore interno del server', status);
}
