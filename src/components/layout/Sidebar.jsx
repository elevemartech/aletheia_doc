import { useProfile } from '../../contexts/ProfileContext'
import NavGroup from './NavGroup'
import { NAV_ITEMS } from '../../data/navigation'

const PROFILES = [
  { id: 'operator', label: 'Operador', color: 'var(--indigo)' },
  { id: 'manager',  label: 'Gestor',   color: 'var(--green)'  },
  { id: 'all',      label: 'Todos',    color: 'var(--text-4)' },
]

export default function Sidebar({ activePage, onNavigate }) {
  const { profile, setProfile } = useProfile()

  return (
    <aside style={{
      width: 240,
      flexShrink: 0,
      borderRight: '1px solid var(--border)',
      background: 'var(--surface)',
      position: 'sticky',
      top: 0,
      height: '100vh',
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
    }}>

      {/* Logo */}
      <div style={{ padding: '28px 20px 20px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--indigo)', letterSpacing: '-0.02em' }}>
          ELEVE.IA
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-4)', marginTop: 2 }}>
          Documentação da Plataforma
        </div>
      </div>

      {/* Profile toggle */}
      <div style={{ padding: '14px 16px', borderBottom: '1px solid var(--border)' }}>
        <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase', color: 'var(--text-4)', marginBottom: 8 }}>
          Meu perfil
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {PROFILES.map(p => (
            <button
              key={p.id}
              onClick={() => setProfile(p.id)}
              style={{
                flex: 1,
                padding: '4px 6px',
                fontSize: 11,
                fontWeight: profile === p.id ? 600 : 400,
                color: profile === p.id ? 'var(--white)' : 'var(--text-3)',
                background: profile === p.id ? p.color : 'transparent',
                border: `1px solid ${profile === p.id ? p.color : 'var(--border)'}`,
                borderRadius: 6,
                cursor: 'pointer',
                transition: 'all .15s',
                fontFamily: 'inherit',
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
        {profile !== 'all' && (
          <div style={{ fontSize: 10, color: 'var(--text-4)', marginTop: 8, lineHeight: 1.4 }}>
            <span style={{
              display: 'inline-block', width: 6, height: 6,
              borderRadius: '50%', background: 'var(--indigo)',
              marginRight: 4, verticalAlign: 'middle',
            }} />
            exclusivo operadores
            {'  '}
            <span style={{
              display: 'inline-block', width: 6, height: 6,
              borderRadius: '50%', background: 'var(--green)',
              marginRight: 4, marginLeft: 6, verticalAlign: 'middle',
            }} />
            exclusivo gestores
          </div>
        )}
      </div>

      {/* Nav groups */}
      <nav style={{ padding: '12px 0', flex: 1 }}>
        {NAV_ITEMS.map(group => (
          <NavGroup
            key={group.id}
            group={group}
            activePage={activePage}
            onNavigate={onNavigate}
          />
        ))}
      </nav>
    </aside>
  )
}
