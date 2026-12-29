import { demoStore } from '../models/demoStore.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import { sanitizeText } from '../utils/sanitize.js';

export function updateSettings(req, res) {
  const user = demoStore.users.find((u) => u.id === req.user.id);
  if (!user) return sendError(res, 'Utente non trovato', 404);

  if (req.body.name) user.name = sanitizeText(req.body.name);
  if (req.body.bio !== undefined) user.bio = sanitizeText(req.body.bio);
  if (req.body.theme === 'dark' || req.body.theme === 'light') user.theme = req.body.theme;
  if (req.body.language === 'it' || req.body.language === 'en') user.language = req.body.language;
  if (typeof req.body.notificationsEnabled === 'boolean') {
    user.notificationsEnabled = req.body.notificationsEnabled;
  }
  if (typeof req.body.isPrivate === 'boolean') user.isPrivate = req.body.isPrivate;

  const { passwordHash, ...safeUser } = user;
  return sendSuccess(res, { user: safeUser }, 'Impostazioni aggiornate');
}
