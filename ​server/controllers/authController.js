import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { demoStore } from '../models/demoStore.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import { sanitizeText } from '../utils/sanitize.js';

function signToken(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role, name: user.name },
    env.jwtSecret,
    { expiresIn: '7d' }
  );
}

function publicUser(u) {
  return {
    id: u.id,
    name: u.name,
    username: u.username,
    email: u.email,
    role: u.role,
    bio: u.bio,
    theme: u.theme,
    language: u.language,
    notificationsEnabled: u.notificationsEnabled,
    isPrivate: u.isPrivate,
    isBanned: u.isBanned,
    following: u.following || []
  };
}

export async function login(req, res) {
  const email = sanitizeText(req.body.email).toLowerCase();
  const password = String(req.body.password || '');

  const user = demoStore.users.find((u) => u.email.toLowerCase() === email);
  if (!user) return sendError(res, 'Credenziali non valide', 401);
  if (user.isBanned) return sendError(res, 'Account sospeso', 403);

  const match = await bcrypt.compare(password, user.passwordHash);
  if (!match) return sendError(res, 'Credenziali non valide', 401);

  const token = signToken(user);
  return sendSuccess(res, { token, user: publicUser(user) }, 'Accesso effettuato');
}

export async function register(req, res) {
  const name = sanitizeText(req.body.name);
  const email = sanitizeText(req.body.email).toLowerCase();
  const password = String(req.body.password || '');

  if (password.length < 6) {
    return sendError(res, 'La password deve avere almeno 6 caratteri', 400);
  }

  const exists = demoStore.users.some((u) => u.email.toLowerCase() === email);
  if (exists) return sendError(res, 'Email già registrata', 409);

  const passwordHash = await bcrypt.hash(password, 10);
  const newUser = {
    id: `usr-${Date.now()}`,
    name,
    username: email.split('@')[0].replace(/[^a-z0-9]/gi, '') + Math.floor(Math.random() * 99),
    email,
    passwordHash,
    role: 'user',
    bio: 'Nuovo membro di NEXORA',
    theme: 'dark',
    language: 'it',
    notificationsEnabled: true,
    isPrivate: false,
    isBanned: false,
    following: []
  };

  demoStore.users.push(newUser);
  const token = signToken(newUser);
  return sendSuccess(res, { token, user: publicUser(newUser) }, 'Registrazione completata', 201);
}

export async function me(req, res) {
  const user = demoStore.users.find((u) => u.id === req.user.id);
  if (!user) return sendError(res, 'Utente non trovato', 404);
  return sendSuccess(res, { user: publicUser(user) });
}

export async function forgotPassword(req, res) {
  const email = sanitizeText(req.body.email).toLowerCase();
  if (!email) return sendError(res, 'Inserisci una email valida', 400);
  return sendSuccess(
    res,
    { email },
    'Se la email è registrata, riceverai un link di recupero (Demo mode).'
  );
}

export async function logout(req, res) {
  return sendSuccess(res, {}, 'Logout effettuato');
}
