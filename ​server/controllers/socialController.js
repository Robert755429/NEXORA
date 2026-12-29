import { demoStore } from '../models/demoStore.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';
import { sanitizeText } from '../utils/sanitize.js';

export function getPosts(req, res) {
  const tag = req.query.tag;
  const items = tag && tag !== 'Tutti'
    ? demoStore.posts.filter((p) => p.tag === tag)
    : demoStore.posts;
  return sendSuccess(res, { posts: items });
}

export function createPost(req, res) {
  const content = sanitizeText(req.body.content);
  const tag = sanitizeText(req.body.tag) || 'Generale';
  if (!content) return sendError(res, 'Il testo del post è obbligatorio', 400);

  const post = {
    id: `post-${Date.now()}`,
    authorId: req.user.id,
    authorName: req.user.name,
    content,
    tag,
    likes: 0,
    likedBy: [],
    createdAt: new Date().toISOString(),
    comments: []
  };

  demoStore.posts.unshift(post);
  return sendSuccess(res, { post }, 'Post pubblicato', 201);
}

export function toggleLike(req, res) {
  const post = demoStore.posts.find((p) => p.id === req.params.id);
  if (!post) return sendError(res, 'Post non trovato', 404);

  const idx = post.likedBy.indexOf(req.user.id);
  if (idx === -1) {
    post.likedBy.push(req.user.id);
    post.likes += 1;
  } else {
    post.likedBy.splice(idx, 1);
    post.likes = Math.max(0, post.likes - 1);
  }
  return sendSuccess(res, { post });
}

export function addComment(req, res) {
  const post = demoStore.posts.find((p) => p.id === req.params.id);
  if (!post) return sendError(res, 'Post non trovato', 404);

  const content = sanitizeText(req.body.content);
  if (!content) return sendError(res, 'Commento vuoto', 400);

  const comment = {
    id: `cmt-${Date.now()}`,
    authorName: req.user.name,
    content,
    createdAt: new Date().toISOString()
  };

  post.comments.push(comment);
  return sendSuccess(res, { post, comment }, 'Commento aggiunto', 201);
}

export function toggleFollow(req, res) {
  const targetId = req.params.userId;
  const current = demoStore.users.find((u) => u.id === req.user.id);
  if (!current) return sendError(res, 'Utente non trovato', 404);

  current.following = current.following || [];
  const exists = current.following.includes(targetId);
  if (exists) {
    current.following = current.following.filter((id) => id !== targetId);
  } else {
    current.following.push(targetId);
  }
  return sendSuccess(res, { following: current.following, isFollowing: !exists });
}
