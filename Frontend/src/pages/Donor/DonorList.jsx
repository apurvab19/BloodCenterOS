import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Plus, Pencil, Trash2, UserCheck } from 'lucide-react'
import { getAll, search, remove } from '../../services/donorService'
import Card from '../../components/ui/Card'
import Table from '../../components/ui/Table'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Input from '../../components/ui/Input'
import styles from './DonorList.module.css'

const bloodGroupVariant = {
  'O-': 'danger', 'O+': 'success',
  'A+': 'info',   'A-': 'info',
  'B+': 'warning','B-': 'warning',
  'AB+':'default','AB-':'default',
}

export default function DonorList() {
  const navigate = useNavigate()
  const [donors, setDonors]   = useState([])
  const [query, setQuery]     = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => { fetchDonors() }, [])

  const fetchDonors = async () => {
    setLoading(true)
    try {
      const res = await getAll()
      setDonors(res.data)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (e) => {
    const val = e.target.value
    setQuery(val)
    if (val.trim().length === 0) { fetchDonors(); return }
    if (val.trim().length < 2) return
    const res = await search(val.trim())
    setDonors(res.data)
  }

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete donor ${name}?`)) return
    await remove(id)
    fetchDonors()
  }

  const columns = [
    { key: 'donorCode',  label: 'Donor Code' },
    { key: 'firstName',  label: 'Name',
      render: (_, row) => `${row.firstName} ${row.lastName ?? ''}`.trim() },
    { key: 'bloodGroup', label: 'Blood Group',
      render: val => <Badge variant={bloodGroupVariant[val] ?? 'default'}>{val}</Badge> },
    { key: 'phone',      label: 'Phone' },
    { key: 'city',       label: 'City' },
    { key: 'totalDonations', label: 'Donations' },
    { key: 'donorId',    label: 'Actions',
      render: (id, row) => (
        <div className={styles.actions}>
          <Button variant="secondary" size="sm" icon={<UserCheck size={14} />}
            onClick={() => navigate(`/screening/add?donorId=${id}`)}>Screen</Button>
          <Button variant="ghost" size="sm" icon={<Pencil size={14} />}
            onClick={() => navigate(`/donors/edit/${id}`)}>Edit</Button>
          <Button variant="danger" size="sm" icon={<Trash2 size={14} />}
            onClick={() => handleDelete(id, row.firstName)}>Delete</Button>
        </div>
      )
    },
  ]

  return (
    <div className={styles.page}>
      <div className={styles.toolbar}>
        <Input
          placeholder="Search by name, phone, blood group..."
          value={query}
          onChange={handleSearch}
          icon={<Search size={15} />}
        />
        <Button icon={<Plus size={16} />} onClick={() => navigate('/donors/add')}>
          Add Donor
        </Button>
      </div>

      <Card padding={false}>
        {loading
          ? <p className={styles.loading}>Loading donors...</p>
          : <Table columns={columns} data={donors} emptyText="No donors found." />
        }
      </Card>
    </div>
  )
}
