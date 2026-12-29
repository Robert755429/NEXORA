import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { demoStore } from '../models/demoStore.js';
import { sendError } from '../utils/apiResponse.js';

export function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return sendError(res, 'Token di autenticazione mancante', 401);
  }

  try {
    const decoded = jwt.verify(token, env.jwtSecret);
    const demoUser = demoStore.users.find((u) => u.id === decoded.id);
    if (demoUser && demoUser.isBanned) {
      return sendError(res, 'Account sospeso dall’amministrazione', 403);
    }
    req.user = decoded;
    next();
  } catch {
    return sendError(res, 'Token non valido o scaduto', 401);
  }
}
