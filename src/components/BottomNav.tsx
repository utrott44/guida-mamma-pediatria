import type { CSSProperties } from 'react';
import type { Tab } from '../hooks/useHashRoute';
import { IconNavCrescita, IconNavLatte, IconNavPediatra, IconNavSintomi } from './icons';

const TABS: { id: Tab; label: string; Icon: typeof IconNavSintomi; color: string }[] = [
  { id: 'sintomi', label: 'Sintomi', Icon: IconNavSintomi, color: '#0089A0' },
  { id: 'crescita', label: 'Crescita', Icon: IconNavCrescita, color: '#7B53AF' },
  { id: 'latte', label: 'Latte', Icon: IconNavLatte, color: '#D93D3D' },
  { id: 'pediatra', label: 'Pediatra', Icon: IconNavPediatra, color: '#17867B' },
];

export function BottomNav({ active, onSelect }: { active: Tab; onSelect: (t: Tab) => void }) {
  return (
    <nav className="bottom-nav" aria-label="Sezioni principali">
      <ul>
        {TABS.map(({ id, label, Icon, color }) => {
          const isActive = id === active;
          return (
            <li key={id}>
              <a
                href={`#/${id}`}
                className={`bn-item ${isActive ? 'is-active' : ''}`}
                style={{ '--bn': color } as CSSProperties}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onSelect(id);
                }}
              >
                <Icon size={26} />
                <span>{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
