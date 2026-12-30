export const OWNER_BADGES = [
  {
    id: 'owner-crown',
    label: 'Owner',
    description: 'Proprietario di NEXORA',
    color: '#c084fc'
  },
  {
    id: 'eclipse-founder',
    label: 'Eclipse Founder',
    description: 'Fondatore originale del progetto',
    color: '#a855f7'
  },
  {
    id: 'core-architect',
    label: 'Core Architect',
    description: 'Accesso completo a sistema e moderazione',
    color: '#818cf8'
  }
];

export function getUserBadges(user) {
  if (!user) return [];
  if (user.role === 'owner' || user.username === 'epclise') {
    return OWNER_BADGES;
  }
  if (user.role === 'admin') {
    return [
      { id: 'admin', label: 'Admin', description: 'Amministratore di sistema', color: '#8b5cf6' }
    ];
  }
  if (user.role === 'moderator') {
    return [
      { id: 'mod', label: 'Moderator', description: 'Moderatore della community', color: '#6366f1' }
    ];
  }
  return [];
}
