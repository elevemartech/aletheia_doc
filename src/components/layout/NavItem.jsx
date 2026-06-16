import { useProfile } from '../../contexts/ProfileContext'
import { isItemDimmed } from '../../data/navigation'

export default function NavItem({ item, activePage, onNavigate }) {
  const { profile } = useProfile()
  const dimmed = isItemDimmed(item, profile)
  const active = activePage === item.id

  return (
    <button
      onClick={() => onNavigate(item.id)}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        padding: '6px 20px 6px 34px',
        fontSize: 12,
        fontWeight: active ? 500 : 400,
        color: active ? 'var(--indigo)' : 'var(--text-3)',
        background: active ? 'var(--indigo-light)' : 'transparent',
        borderLeft: `2px solid ${active ? 'var(--indigo)' : 'transparent'}`,
        cursor: 'pointer',
        textAlign: 'left',
        opacity: dimmed ? 0.4 : 1,
        transition: 'all .15s',
        fontFamily: 'inherit',
        border: 'none',
      }}
    >
      {item.label}
      {item.role && !dimmed && (
        <span style={{
          width: 6, height: 6,
          borderRadius: '50%',
          background: item.role === 'operator' ? 'var(--indigo)' : 'var(--green)',
          flexShrink: 0,
          marginLeft: 4,
        }} />
      )}
    </button>
  )
}
