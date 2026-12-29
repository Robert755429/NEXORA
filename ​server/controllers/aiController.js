import { env } from '../config/env.js';
import { demoStore } from '../models/demoStore.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import { sanitizeText } from '../utils/sanitize.js';

export function getHistory(req, res) {
  const history = demoStore.aiConversations.filter((c) => c.userId === req.user.id);
  return sendSuccess(res, { history });
}

export async function askAi(req, res) {
  const prompt = sanitizeText(req.body.prompt);
  if (!prompt) return sendError(res, 'Il prompt è obbligatorio', 400);

  let responseText = '';

  if (env.aiApiKey) {
    try {
      const apiRes = await fetch(env.aiApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${env.aiApiKey}`
        },
        body: JSON.stringify({
          model: env.aiModel,
          messages: [{ role: 'user', content: prompt }]
        })
      });
      const json = await apiRes.json();
      responseText = json?.choices?.[0]?.message?.content || 'Nessuna risposta dal provider AI.';
    } catch {
      responseText = 'Connessione al provider AI non riuscita. Risposta in modalità demo attiva.';
    }
  } else {
    responseText = `[NEXORA AI Demo] Ho analizzato la tua richiesta: "${prompt}". Suggerimento operativo: suddividi il task in moduli chiari, valida gli input lato server e verifica le metriche in Dashboard.`;
  }

  const entry = {
    id: `ai-${Date.now()}`,
    userId: req.user.id,
    title: prompt.slice(0, 42) + (prompt.length > 42 ? '…' : ''),
    prompt,
    response: responseText,
    createdAt: new Date().toISOString()
  };

  demoStore.aiConversations.unshift(entry);
  return sendSuccess(res, { conversation: entry }, 'Risposta generata', 201);
}

export function deleteHistoryItem(req, res) {
  const idx = demoStore.aiConversations.findIndex(
    (c) => c.id === req.params.id && c.userId === req.user.id
  );
  if (idx === -1) return sendError(res, 'Conversazione non trovata', 404);
  demoStore.aiConversations.splice(idx, 1);
  return sendSuccess(res, {}, 'Conversazione eliminata');
}
