import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { getById, update } from '../../services/donorService'
import Card, { CardHeader } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import DonorForm from '../../components/forms/DonorForm'

export default function EditDonor() {
  const { id }    = useParams()
  const navigate  = useNavigate()
  const [donor, setDonor]     = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  useEffect(() => {
    getById(id).then(res => setDonor(res.data))
  }, [id])

  const handleSubmit = async (data) => {
    setLoading(true)
    setError('')
    try {
      await update(id, data)
      navigate('/donors')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update donor.')
    } finally {
      setLoading(false)
    }
  }

  if (!donor) return <p style={{ padding: 24, color: 'var(--text)' }}>Loading donor...</p>

  return (
    <div>
      <Button variant="ghost" size="sm" icon={<ArrowLeft size={15} />}
        onClick={() => navigate('/donors')} style={{ marginBottom: 16 }}>
        Back to Donors
      </Button>

      <Card>
        <CardHeader
          title={`Edit Donor — ${donor.firstName} ${donor.lastName ?? ''}`}
          subtitle={`Donor Code: ${donor.donorCode}`}
        />
        {error && <p style={{ color: 'var(--accent)', fontSize: 13, marginBottom: 12 }}>{error}</p>}
        <DonorForm initial={donor} onSubmit={handleSubmit} loading={loading} />
      </Card>
    </div>
  )
}
