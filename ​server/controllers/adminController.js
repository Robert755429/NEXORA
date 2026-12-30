import { demoStore } from '../models/demoStore.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';

export function getAdminOverview(req, res) {
  const users = demoStore.users.map(({ passwordHash, ...safe }) => safe);
  return sendSuccess(res, {
    metrics: {
      totalUsers: users.length,
      totalPosts: demoStore.posts.length,
      totalProducts: demoStore.products.length,
      totalMessages: demoStore.messages.length
    },
    users,
    posts: demoStore.posts
  });
}
export function toggleBanUser(req, res) {
  const user = demoStore.users.find((u) => u.id === req.params.userId);
  if (!user) return sendError(res, 'Utente non trovato', 404);
  if (['owner', 'admin'].includes(user.role)) {
    return sendError(res, 'Non puoi sospendere un owner o un admin', 400);
  }
  user.isBanned = !user.isBanned;
  return sendSuccess(res, { userId: user.id, isBanned: user.isBanned });
}

export function deletePostAdmin(req, res) {
  const idx = demoStore.posts.findIndex((p) => p.id === req.params.postId);
  if (idx === -1) return sendError(res, 'Post non trovato', 404);
  demoStore.posts.splice(idx, 1);
  return sendSuccess(res, {}, 'Post rimosso dalla moderazione');
}
