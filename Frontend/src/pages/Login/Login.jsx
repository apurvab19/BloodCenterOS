import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Droplets } from 'lucide-react'
import { login, saveSession } from '../../services/authService'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import styles from './Login.module.css'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm]     = useState({ userName: '', password: '' })
  const [error, setError]   = useState('')
  const [loading, setLoading] = useState(false)

  const set = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await login(form)
      saveSession(res.data)
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid username or password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.card}>
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.brandIcon}>
            <Droplets size={28} />
          </div>
          <div>
            <h1 className={styles.brandName}>BloodCenter<b>OS</b></h1>
            <p className={styles.brandSub}>Blood Center Management System</p>
          </div>
        </div>

        <h2 className={styles.title}>Sign in to your account</h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <Input
            label="Username"
            name="userName"
            placeholder="Enter your username"
            value={form.userName}
            onChange={set}
            required
          />
          <Input
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
            value={form.password}
            onChange={set}
            required
          />

          {error && <p className={styles.error}>{error}</p>}

          <Button type="submit" size="lg" disabled={loading} className={styles.submitBtn}>
            {loading ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>
      </div>
    </div>
  )
}
