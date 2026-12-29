import { sendError } from '../utils/apiResponse.js';

export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      return sendError(res, 'Permessi insufficienti per questa operazione', 403);
    }
    next();
  };
}
