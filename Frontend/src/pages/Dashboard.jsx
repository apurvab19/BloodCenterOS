import { useEffect, useState } from 'react'
import { Users, Droplets, FlaskConical, Package, AlertTriangle, TrendingUp } from 'lucide-react'
import { getStats, getRecentDonors } from '../services/dashboardService'
import StatCard from '../components/ui/StatCard'
import Card, { CardHeader } from '../components/ui/Card'
import Table from '../components/ui/Table'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import styles from './Dashboard.module.css'

const bloodGroupVariant = {
  'O-': 'danger', 'O+': 'success',
  'A+': 'info',   'A-': 'info',
  'B+': 'warning','B-': 'warning',
  'AB+':'default','AB-':'default',
}

const donorColumns = [
  { key: 'donorCode',    label: 'Code' },
  { key: 'donorName',    label: 'Donor Name' },
  { key: 'bloodGroup',   label: 'Blood Group',
    render: val => <Badge variant={bloodGroupVariant[val] ?? 'default'}>{val ?? '—'}</Badge> },
  { key: 'phone',        label: 'Phone' },
  { key: 'registeredAt', label: 'Registered',
    render: val => val ? new Date(val).toLocaleDateString('en-IN') : '—' },
]

export default function Dashboard() {
  const [stats, setStats]           = useState(null)
  const [recentDonors, setRecent]   = useState([])
  const [loading, setLoading]       = useState(true)

  useEffect(() => {
    Promise.all([getStats(), getRecentDonors()])
      .then(([s, d]) => {
        setStats(s.data)
        setRecent(d.data)
      })
      .finally(() => setLoading(false))
  }, [])

  const statCards = stats ? [
    { title: 'Total Donors',      value: stats.totalDonors,       icon: <Users size={22} />,        trend: stats.donorsToday > 0 ? `+${stats.donorsToday} today` : null,       color: 'red'  },
    { title: 'Units Collected',   value: stats.totalCollections,  icon: <Droplets size={22} />,     trend: stats.collectionsToday > 0 ? `+${stats.collectionsToday} today` : null, color: 'red' },
    { title: 'Tests Pending',     value: stats.testsPending,      icon: <FlaskConical size={22} />, trend: null,                                                                color: 'gray' },
    { title: 'Units in Stock',    value: stats.totalUnitsInStock, icon: <Package size={22} />,      trend: null,                                                                color: 'red'  },
    { title: 'Critical Requests', value: stats.criticalRequests,  icon: <AlertTriangle size={22} />,trend: null,                                                                color: 'gray' },
    { title: 'Issued This Month', value: stats.issuedThisMonth,   icon: <TrendingUp size={22} />,   trend: null,                                                                color: 'red'  },
  ] : []

  if (loading) return <p style={{ padding: 24, color: 'var(--text)' }}>Loading dashboard...</p>

  return (
    <div className={styles.page}>
      {/* Stats */}
      <div className={styles.statsGrid}>
        {statCards.map(s => <StatCard key={s.title} {...s} />)}
      </div>

      {/* Recent Donors */}
      <Card padding={false}>
        <div style={{ padding: '20px 20px 0' }}>
          <CardHeader
            title="Recently Registered Donors"
            subtitle="Latest donor registrations"
            action={<Button variant="ghost" size="sm" onClick={() => window.location.href='/donors'}>View All</Button>}
          />
        </div>
        <Table
          columns={donorColumns}
          data={recentDonors}
          emptyText="No donors registered yet."
        />
      </Card>
    </div>
  )
}
