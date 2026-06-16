import { useState } from 'react'
import NavItem from './NavItem'

export default function NavGroup({ group, activePage, onNavigate }) {
  const [open, setOpen] = useState(group.defaultOpen ?? true)

  return (
    <div style={{ marginBottom: 4 }}>
      <button
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          padding: '6px 20px',
          fontSize: 10,
          fontWeight: 600,
          letterSpacing: '.07em',
          textTransform: 'uppercase',
          color: 'var(--text-4)',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'inherit',
        }}
      >
        {group.label}
        <svg
          width="12" height="12" viewBox="0 0 12 12" fill="none"
          style={{ transform: open ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform .2s' }}
        >
          <path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      {open && (
        <div>
          {group.children.map(item => (
            <NavItem
              key={item.id}
              item={item}
              activePage={activePage}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}
    </div>
  )
}
