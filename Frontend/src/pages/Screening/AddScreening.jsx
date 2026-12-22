import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { add } from '../../services/screeningService'
import Card, { CardHeader } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import ScreeningForm from '../../components/forms/ScreeningForm'

export default function AddScreening() {
  const navigate = useNavigate()

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (data) => {
    setLoading(true)
    setError('')

    try {
      await add(data)
      navigate('/screening')
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to add screening record.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div>
      <Button
        variant="ghost"
        size="sm"
        icon={<ArrowLeft size={15} />}
        onClick={() => navigate('/screening')}
        style={{ marginBottom: 16 }}
      >
        Back to Screenings
      </Button>

      <Card>
        <CardHeader
          title="Add Screening"
          subtitle="Fill in the screening details below"
        />

        {error && (
          <p
            style={{
              color: 'var(--accent)',
              fontSize: 13,
              marginBottom: 12
            }}
          >
            {error}
          </p>
        )}

        <ScreeningForm
          onSubmit={handleSubmit}
          loading={loading}
        />
      </Card>
    </div>
  )
}