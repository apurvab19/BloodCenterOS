import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { add } from '../../services/donorService'
import Card, { CardHeader } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import DonorForm from '../../components/forms/DonorForm'

export default function AddDonor() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')

  const handleSubmit = async (data) => {
    setLoading(true)
    setError('')
    try {
      await add(data)
      navigate('/donors')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register donor.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Button variant="ghost" size="sm" icon={<ArrowLeft size={15} />}
        onClick={() => navigate('/donors')} style={{ marginBottom: 16 }}>
        Back to Donors
      </Button>

      <Card>
        <CardHeader title="Register New Donor" subtitle="Fill in the donor details below" />
        {error && <p style={{ color: 'var(--accent)', fontSize: 13, marginBottom: 12 }}>{error}</p>}
        <DonorForm onSubmit={handleSubmit} loading={loading} />
      </Card>
    </div>
  )
}
