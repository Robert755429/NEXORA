import { demoStore } from '../models/demoStore.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import { sanitizeText } from '../utils/sanitize.js';

export function getRooms(req, res) {
  return sendSuccess(res, { rooms: demoStore.rooms });
}

export function getMessages(req, res) {
  const roomId = req.params.roomId;
  const messages = demoStore.messages.filter((m) => m.roomId === roomId);
  return sendSuccess(res, { messages });
}

export function sendMessage(req, res) {
  const roomId = req.params.roomId;
  const content = sanitizeText(req.body.content);
  if (!content) return sendError(res, 'Messaggio vuoto', 400);

  const roomExists = demoStore.rooms.some((r) => r.id === roomId);
  if (!roomExists) return sendError(res, 'Stanza non trovata', 404);

  const message = {
    id: `msg-${Date.now()}`,
    roomId,
    senderId: req.user.id,
    senderName: req.user.name,
    content,
    createdAt: new Date().toISOString()
  };

  demoStore.messages.push(message);
  return sendSuccess(res, { message }, 'Messaggio inviato', 201);
}
