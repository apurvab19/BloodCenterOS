import Card from '../components/ui/Card'

export default function Placeholder({ name }) {
  return (
    <Card>
      <p style={{ color: 'var(--text)', fontSize: 14 }}>
        <strong>{name}</strong> page — coming soon.
      </p>
    </Card>
  )
}
