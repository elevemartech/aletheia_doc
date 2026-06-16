// ─── Callout ─────────────────────────────────────────────
export function Callout({ type = 'blue', children }) {
  return (
    <div className={`callout callout-${type}`}>
      {children}
    </div>
  )
}

// ─── Badge ────────────────────────────────────────────────
export function Badge({ variant = 'gray', children }) {
  return <span className={`badge badge-${variant}`}>{children}</span>
}

// ─── RoleBadge ────────────────────────────────────────────
export function RoleBadge({ role }) {
  const map = {
    operator: { cls: 'role-badge-operator', label: 'Operadores' },
    manager:  { cls: 'role-badge-manager',  label: 'Gestores'   },
    both:     { cls: 'role-badge-both',     label: 'Todos os perfis' },
  }
  const { cls, label } = map[role] || map.both
  return <span className={`role-badge ${cls}`}>{label}</span>
}

// ─── SectionWrap ─────────────────────────────────────────
// Dims sections that don't belong to the selected profile
import { useProfile } from '../../contexts/ProfileContext'

export function SectionWrap({ role, children }) {
  const { profile } = useProfile()
  const dimmed = profile !== 'all' && role && role !== profile
  return (
    <div className={dimmed ? 'section-dimmed' : ''}>
      {children}
    </div>
  )
}

// ─── FlowSteps ────────────────────────────────────────────
export function FlowSteps({ steps }) {
  return (
    <div className="flow-steps">
      {steps.map((step, i) => (
        <div key={i} className="fstep">
          <div className={`fstep-box ${step.active ? 'active' : ''} ${step.terminal ? 'terminal' : ''} ${step.skip ? 'skip' : ''}`}>
            {step.label}
          </div>
          {i < steps.length - 1 && <span className="fstep-arrow">→</span>}
        </div>
      ))}
    </div>
  )
}

// ─── Pipeline ─────────────────────────────────────────────
export function Pipeline({ stages }) {
  return (
    <div className="pipeline">
      {stages.map((stage, i) => (
        <div key={i} className="pipe-stage">
          <div className="pipe-num">{i + 1}</div>
          <div className="pipe-title">{stage.title}</div>
          <div className="pipe-desc">{stage.desc}</div>
        </div>
      ))}
    </div>
  )
}

// ─── ChatWindow ───────────────────────────────────────────
export function ChatWindow({ agentInitial = 'S', agentName = 'Sofia · Assistente Virtual', schoolName = 'Escola Aletheia', children }) {
  return (
    <div className="chat-window">
      <div className="chat-header">
        <div className="chat-avatar av-agent">{agentInitial}</div>
        <div>
          <div className="chat-header-name">{agentName}</div>
          <div className="chat-header-sub">{schoolName} · online</div>
        </div>
      </div>
      {children}
    </div>
  )
}

export function ChatStep({ label }) {
  return <div className="chat-step-label">{label}</div>
}

export function ChatMsg({ role = 'agent', initial, children }) {
  const isUser = role === 'user'
  const avClass = isUser ? 'av-user' : 'av-agent'
  const bubbleClass = isUser ? 'bubble bubble-user' : 'bubble bubble-agent'
  const initial_ = initial || (isUser ? 'M' : 'S')

  return (
    <div className={`chat-msg${isUser ? ' user' : ''}`}>
      <div className={`av-sm ${avClass}`}>{initial_}</div>
      <div className={bubbleClass}>{children}</div>
    </div>
  )
}

export function BubbleSystem({ children }) {
  return <div className="bubble-system">{children}</div>
}

export function MenuOptions({ options }) {
  return (
    <div className="menu-options">
      {options.map((opt, i) => (
        <div key={i} className="menu-btn">{opt}</div>
      ))}
    </div>
  )
}

// ─── RefGrid + RefCategory ────────────────────────────────
export function RefGrid({ children }) {
  return <div className="ref-grid">{children}</div>
}

export function RefCategory({ color, title, lock, free, items, extra }) {
  return (
    <div className="ref-category">
      <div className="ref-cat-header">
        <div className="ref-cat-title">
          <span className="ref-cat-dot" style={{ background: color }} />
          {title}
        </div>
        {lock && <span className="ref-lock">🔒 {lock}</span>}
        {free && <span className="ref-free">✓ {free}</span>}
      </div>
      <div className="ref-items">
        {items.map((item, i) => (
          <div key={i} className="ref-item">
            <span className="ref-item-name">{item.name}</span>
            <span className="ref-item-phrase">{item.phrase}</span>
            {item.note && <span className="ref-item-note">{item.note}</span>}
          </div>
        ))}
      </div>
      {extra}
    </div>
  )
}
