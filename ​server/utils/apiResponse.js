export function sendSuccess(res, data = {}, message = 'OK', status = 200) {
  return res.status(status).json({
    success: true,
    message,
    data
  });
}

export function sendError(res, message = 'Errore interno del server', status = 500, details = null) {
  return res.status(status).json({
    success: false,
    message,
    ...(details ? { details } : {})
  });
}
