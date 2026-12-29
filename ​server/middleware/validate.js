import { sendError } from '../utils/apiResponse.js';

export function validateRequired(fields = []) {
  return (req, res, next) => {
    const missing = fields.filter((field) => {
      const val = req.body?.[field];
      return val === undefined || val === null || String(val).trim() === '';
    });

    if (missing.length > 0) {
      return sendError(res, `Campi obbligatori mancanti: ${missing.join(', ')}`, 400);
    }
    next();
  };
}
