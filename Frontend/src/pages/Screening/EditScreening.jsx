import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { getById, update } from '../../services/screeningService'
import Card, { CardHeader } from '../../components/ui/Card'
import Button from '../../components/ui/Button'
import ScreeningForm from '../../components/forms/ScreeningForm'

export default function EditScreening() {
  const { id } = useParams()

  const navigate = useNavigate()

  const [screening, setScreening] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    getById(id).then(res => setScreening(res.data))
  }, [id])

  const handleSubmit = async (data) => {
    setLoading(true)
    setError('')

    try {
      await update(id, data)
      navigate('/screening')
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to update screening record.'
      )
    } finally {
      setLoading(false)
    }
  }

  if (!screening) {
    return (
      <p style={{ padding: 24, color: 'var(--text)' }}>
        Loading screening...
      </p>
    )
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
          title={`Edit Screening — ${screening.donorName ?? ''}`}
          subtitle={`Screening ID: ${screening.donorHealthHistoryId}`}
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
          initial={screening}
          onSubmit={handleSubmit}
          loading={loading}
        />
      </Card>
    </div>
  )
}