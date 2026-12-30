import { useState, useEffect } from 'react';
import { Send } from 'lucide-react';
import { chatApi } from '../../api/chatApi.js';
import { formatDateTime } from '../../utils/formatters.js';
import { useToast } from '../../hooks/useToast.js';
import Card from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';

export default function ChatPage() {
  const [rooms, setRooms] = useState([]);
  const [activeRoom, setActiveRoom] = useState('room-general');
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const { addToast } = useToast();

  useEffect(() => {
    chatApi
      .getRooms()
      .then((res) => {
        setRooms(res.rooms || []);
        if (res.rooms?.[0]?.id) setActiveRoom(res.rooms[0].id);
      })
      .catch((err) => addToast(err.message, 'error'));
  }, []);

  useEffect(() => {
    if (!activeRoom) return;
    chatApi
      .getMessages(activeRoom)
      .then((res) => setMessages(res.messages || []))
      .catch((err) => addToast(err.message, 'error'));
  }, [activeRoom]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!draft.trim()) return;
    try {
      await chatApi.sendMessage(activeRoom, draft);
      setDraft('');
      const res = await chatApi.getMessages(activeRoom);
      setMessages(res.messages || []);
    } catch (err) {
      addToast(err.message, 'error');
    }
  };

  return (
    <div style={{ display: 'grid', gap: '16px' }}>
      <h1 style={{ fontSize: '1.6rem', fontWeight: 800 }}>NEXORA Chat</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '240px 1fr', gap: '16px', minHeight: '420px' }}>
        <Card style={{ display: 'grid', gap: '8px', alignContent: 'start' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>STANZE</div>
          {rooms.map((room) => (
            <button
              key={room.id}
              onClick={() => setActiveRoom(room.id)}
              className={activeRoom === room.id ? 'btn-primary' : 'btn-ghost'}
              style={{ justifyContent: 'flex-start' }}
            >
              {room.name}
            </button>
          ))}
        </Card>

        <Card style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '14px' }}>
          <div style={{ display: 'grid', gap: '10px', maxHeight: '340px', overflowY: 'auto' }}>
            {messages.map((msg) => (
              <div
                key={msg.id}
                style={{
                  padding: '10px 14px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'rgba(139, 92, 246, 0.1)',
                  border: '1px solid var(--border-subtle)'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '4px' }}>
                  <strong>{msg.senderName}</strong>
                  <span style={{ color: 'var(--text-muted)' }}>{formatDateTime(msg.createdAt)}</span>
                </div>
                <div style={{ fontSize: '0.9rem' }}>{msg.content}</div>
              </div>
            ))}
          </div>

          <form onSubmit={handleSend} style={{ display: 'flex', gap: '10px' }}>
            <input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Scrivi un messaggio..."
              style={{
                flex: 1,
                padding: '10px 14px',
                borderRadius: 'var(--radius-sm)',
                background: 'rgba(15, 10, 28, 0.72)',
                border: '1px solid var(--border-subtle)',
                color: 'var(--text-primary)'
              }}
            />
            <Button type="submit">
              <Send size={16} />
              <span>Invia</span>
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
}
