import bcrypt from 'bcryptjs';

const defaultPasswordHash = bcrypt.hashSync('Nexora123!', 10);

export const demoStore = {
  users: [
    {
      id: 'usr-1',
      name: '𝖤𝖕𝖈𝖑𝖎𝖘𝖊//ᵒʳᶦᵍᶦⁿᵃˡ',
      username: 'epclise',
      email: 'admin@nexora.app',
      passwordHash: defaultPasswordHash,
      role: 'owner',
      bio: 'Owner & Creator of NEXORA · Contatto: 639758278425',
      theme: 'dark',
      language: 'it',
      notificationsEnabled: true,
      isPrivate: false,
      isBanned: false,
      following: ['usr-2']
    },
    {
      id: 'usr-2',
      name: 'Elena Vance',
      username: 'elenavance',
      email: 'elena@nexora.app',
      passwordHash: defaultPasswordHash,
      role: 'user',
      bio: 'Product Designer & AI Builder',
      theme: 'dark',
      language: 'it',
      notificationsEnabled: true,
      isPrivate: false,
      isBanned: false,
      following: ['usr-1']
    }
  ],
  posts: [
    {
      id: 'post-1',
      authorId: 'usr-1',
      authorName: '𝖤𝖕𝖈𝖑𝖎𝖘𝖊//ᵒʳᶦᵍᶦⁿᵃˡ',
      authorRole: 'owner',
      content: 'Benvenuti su NEXORA: architettura modulare, dark mode viola e modalità demo pronta all’uso.',
      tag: 'Startup',
      likes: 14,
      likedBy: [],
      createdAt: '2026-12-29T10:00:00.000Z',
      comments: [
        {
          id: 'cmt-1',
          authorName: 'Elena Vance',
          content: 'Interfaccia pulitissima e super reattiva!',
          createdAt: '2026-12-29T10:15:00.000Z'
        }
      ]
    }
  ],
  rooms: [
    { id: 'room-general', name: 'NEXORA Lounge', isGroup: true },
    { id: 'room-ai', name: 'AI & Automazioni', isGroup: true },
    { id: 'room-dm-elena', name: 'Elena Vance', isGroup: false }
  ],
  messages: [
    {
      id: 'msg-1',
      roomId: 'room-general',
      senderId: 'usr-1',
      senderName: '𝖤𝖕𝖈𝖑𝖎𝖘𝖊//ᵒʳᶦᵍᶦⁿᵃˡ',
      senderRole: 'owner',
      content: 'Ciao team, chat operativa in modalità demo!',
      createdAt: '2026-12-29T11:00:00.000Z'
    }
  ],
  aiConversations: [
    {
      id: 'ai-1',
      userId: 'usr-1',
      title: 'Architettura SaaS scalabile',
      prompt: 'Come strutturare un SaaS moderno su Render Free?',
      response: 'Separa chiaramente configurazione, middleware, controller e route sul backend, mantieni variabili d’ambiente centralizzate e servi il build statico React da Express.',
      createdAt: '2026-12-29T11:20:00.000Z'
    }
  ],
  products: [
    {
      id: 'prd-1',
      title: 'NEXORA UI Kit Pro',
      description: 'Componenti dark mode con effetto vetro e animazioni fluide per React.',
      price: 49,
      category: 'Design',
      rating: 4.9,
      seller: 'NEXORA Labs'
    },
    {
      id: 'prd-2',
      title: 'AI Prompt Studio Pack',
      description: 'Raccolta strutturata di prompt per analisi, codice e produttività.',
      price: 29,
      category: 'AI',
      rating: 4.8,
      seller: 'Elena Vance'
    },
    {
      id: 'prd-3',
      title: 'Express + Supabase Starter',
      description: 'Struttura API REST con autenticazione, ruoli e gestione errori.',
      price: 79,
      category: 'Codice',
      rating: 5.0,
      seller: '𝖤𝖕𝖈𝖑𝖎𝖘𝖊//ᵒʳᶦᵍᶦⁿᵃˡ'
    }
  ],
  favorites: {
    'usr-1': ['prd-1']
  }
};
