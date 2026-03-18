import React from 'react';

export default function DifficultyBadge({ difficulty }) {
  const cls = { Easy: 'badge-easy', Medium: 'badge-medium', Hard: 'badge-hard' }[difficulty] || 'badge-medium';
  return <span className={cls}>{difficulty}</span>;
}
