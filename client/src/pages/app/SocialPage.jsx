import { useState, useEffect } from 'react';
import { Heart, MessageCircle, Send } from 'lucide-react';
import { socialApi } from '../../api/socialApi.js';
import { POST_TAGS } from '../../config/constants.js';
import { formatDateTime } from '../../utils/formatters.js';
import { getUserBadges } from '../../utils/badges.js';
import { useToast } from '../../hooks/useToast.js';
import Card from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';
import Badge from '../../components/ui/Badge.jsx';
import Avatar from '../../components/ui/Avatar.jsx';

export default function SocialPage() {
  const [posts, setPosts] = useState([]);
  const [selectedTag, setSelectedTag] = useState('Tutti');
  const [content, setContent] = useState('');
  const [postTag, setPostTag] = useState('Tech');
  const [commentDrafts, setCommentDrafts] = useState({});
  const { addToast } = useToast();

  const loadPosts = async (tag = selectedTag) => {
    try {
      const res = await socialApi.getPosts(tag);
      setPosts(res.posts || []);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  useEffect(() => {
    loadPosts(selectedTag);
  }, [selectedTag]);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    try {
      await socialApi.createPost({ content, tag: postTag });
      setContent('');
      addToast('Post pubblicato', 'success');
      loadPosts(selectedTag);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleLike = async (postId) => {
    try {
      await socialApi.toggleLike(postId);
      loadPosts(selectedTag);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  const handleAddComment = async (postId) => {
    const text = (commentDrafts[postId] || '').trim();
    if (!text) return;
    try {
      await socialApi.addComment(postId, text);
      setCommentDrafts((prev) => ({ ...prev, [postId]: '' }));
      loadPosts(selectedTag);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div style={{ display: 'grid', gap: '20px', maxWidth: '780px' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>Social Feed</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Condividi aggiornamenti, idee e discussioni con la community.
        </p>
      </div>

      <Card>
        <form onSubmit={handleCreatePost} style={{ display: 'grid', gap: '12px' }}>
          <textarea
            rows={3}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="A cosa stai lavorando oggi su NEXORA?"
            style={{
              width: '100%',
              padding: '12px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(15, 10, 28, 0.72)',
              border: '1px solid var(--border-subtle)',
              color: 'var(--text-primary)',
              resize: 'vertical'
            }}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <select
              value={postTag}
              onChange={(e) => setPostTag(e.target.value)}
              style={{
                padding: '9px 12px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(15, 10, 28, 0.85)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)'
              }}
            >
              {POST_TAGS.filter((t) => t !== 'Tutti').map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
            <Button type="submit">Pubblica post</Button>
          </div>
        </form>
      </Card>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {POST_TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={selectedTag === tag ? 'btn-primary' : 'btn-ghost'}
            style={{ padding: '7px 14px', fontSize: '0.84rem' }}
          >
            {tag}
          </button>
        ))}
      </div>

      <div style={{ display: 'grid', gap: '14px' }}>
        {posts.map((post) => {
          const authorBadges = getUserBadges({
            role: post.authorRole,
            username: post.authorName === '𝖤𝖕𝖈𝖑𝖎𝖘𝖊//ᵒʳᶦᵍᶦⁿᵃˡ' ? 'epclise' : ''
          });

          return (
            <Card key={post.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', gap: '10px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                  <Avatar name={post.authorName} size={36} />
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                      <span style={{ fontWeight: 700, fontSize: '0.92rem' }}>{post.authorName}</span>
                      {authorBadges.slice(0, 1).map((b) => (
                        <Badge key={b.id} color={b.color}>
                          {b.label}
                        </Badge>
                      ))}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      {formatDateTime(post.createdAt)}
                    </div>
                  </div>
                </div>
                <Badge>{post.tag}</Badge>
              </div>

              <p style={{ marginBottom: '14px', fontSize: '0.95rem' }}>{post.content}</p>

              <div style={{ display: 'flex', gap: '10px', marginBottom: '12px' }}>
                <button onClick={() => handleLike(post.id)} className="btn-ghost" style={{ padding: '6px 12px' }}>
                  <Heart size={15} />
                  <span>{post.likes}</span>
                </button>
                <span className="btn-ghost" style={{ padding: '6px 12px', cursor: 'default' }}>
                  <MessageCircle size={15} />
                  <span>{post.comments?.length || 0}</span>
                </span>
              </div>

              <div style={{ display: 'grid', gap: '8px', paddingTop: '10px', borderTop: '1px solid var(--border-subtle)' }}>
                {(post.comments || []).map((c) => (
                  <div key={c.id} style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    <strong>{c.authorName}:</strong> {c.content}
                  </div>
                ))}
                <div style={{ display: 'flex', gap: '8px', marginTop: '4px' }}>
                  <input
                    value={commentDrafts[post.id] || ''}
                    onChange={(e) => setCommentDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))}
                    placeholder="Scrivi un commento..."
                    style={{
                      flex: 1,
                      padding: '8px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'rgba(15, 10, 28, 0.72)',
                      border: '1px solid var(--border-subtle)',
                      color: 'var(--text-primary)'
                    }}
                  />
                  <Button onClick={() => handleAddComment(post.id)} style={{ padding: '8px 12px' }}>
                    <Send size={15} />
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
