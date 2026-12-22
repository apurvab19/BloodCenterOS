import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { getAll, remove } from '../../services/screeningService'
import Card from '../../components/ui/Card'
import Table from '../../components/ui/Table'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import styles from './ScreeningList.module.css'

const resultVariant = {
  Eligible: 'success',
  Deferred: 'danger',
}

const formatDate = (date) => {
  if (!date) return '-'
  return new Date(date).toLocaleDateString()
}

export default function ScreeningList() {
  const navigate = useNavigate()

  const [screenings, setScreenings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchScreenings()
  }, [])

  const fetchScreenings = async () => {
    setLoading(true)

    try {
      const res = await getAll()
      setScreenings(res.data)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id, donorName) => {
    if (!window.confirm(`Delete screening record for ${donorName}?`)) return

    await remove(id)
    fetchScreenings()
  }

  const columns = [
    {
      key: 'donorName',
      label: 'Donor Name',
    },

    {
      key: 'visitDate',
      label: 'Date',
      render: (val) => formatDate(val),
    },

    {
      key: 'hemoglobin',
      label: 'Hb',
    },

    {
      key: 'bloodPressure',
      label: 'BP',
    },

    {
      key: 'weightKg',
      label: 'Weight',
      render: (val) => val ? `${val} kg` : '-',
    },

    {
      key: 'result',
      label: 'Result',
      render: (val) => (
        <Badge variant={resultVariant[val] ?? 'default'}>
          {val}
        </Badge>
      ),
    },

    {
      key: 'donorHealthHistoryId',
      label: 'Actions',
      render: (id, row) => (
        <div className={styles.actions}>
          <Button
            variant="ghost"
            size="sm"
            icon={<Pencil size={14} />}
            onClick={() => navigate(`/screening/edit/${id}`)}
          >
            Edit
          </Button>

          <Button
            variant="danger"
            size="sm"
            icon={<Trash2 size={14} />}
            onClick={() => handleDelete(id, row.donorName)}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <Button
          icon={<Plus size={16} />}
          onClick={() => navigate('/screening/add')}
        >
          Add Screening
        </Button>
      </div>

      <Card padding={false}>
        {loading ? (
          <p className={styles.loading}>Loading screenings...</p>
        ) : (
          <Table
            columns={columns}
            data={screenings}
            emptyText="No screening records found."
          />
        )}
      </Card>
    </div>
  )
}