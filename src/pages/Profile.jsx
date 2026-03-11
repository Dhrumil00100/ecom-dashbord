import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import toast from 'react-hot-toast'

export default function Profile() {
  const { user, updateProfile } = useAuth()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPass, setShowPass] = useState(false)

  const handleChange = e => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleCancel = () => {
    setForm({ name: user?.name || '', email: user?.email || '', password: '', confirm: '' })
    setError('')
    setEditing(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email) { setError('Name and email are required.'); return }
    if (form.password && form.password.length < 6) { setError('Password must be at least 6 characters.'); return }
    if (form.password && form.password !== form.confirm) { setError('Passwords do not match.'); return }

    setLoading(true)
    await new Promise(r => setTimeout(r, 500))
    const result = updateProfile({ name: form.name, email: form.email, password: form.password || undefined })
    setLoading(false)

    if (result.success) {
      toast.success('Profile updated successfully!')
      setEditing(false)
      setForm(p => ({ ...p, password: '', confirm: '' }))
    } else {
      setError(result.error)
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 md:px-8 py-10 animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white tracking-tight">Profile</h1>
        <p className="text-white/30 text-sm mt-1">Manage your account information</p>
      </div>

      {/* Avatar card */}
      <div className="card p-6 flex items-center gap-5 mb-6">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-400 to-amber-600 flex items-center justify-center text-white text-2xl font-black shadow-lg shrink-0">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">{user?.name}</h2>
          <p className="text-white/40 text-sm">{user?.email}</p>
        </div>
        {!editing && (
          <button onClick={() => setEditing(true)} className="ml-auto btn-secondary text-sm">
            Edit Profile
          </button>
        )}
      </div>

      {/* Form */}
      <div className="card p-6">
        {!editing ? (
          <div className="flex flex-col gap-5">
            <div>
              <label className="label">Full Name</label>
              <div className="input-field opacity-60 cursor-default">{user?.name}</div>
            </div>
            <div>
              <label className="label">Email Address</label>
              <div className="input-field opacity-60 cursor-default">{user?.email}</div>
            </div>
            <div>
              <label className="label">Password</label>
              <div className="input-field opacity-60 cursor-default">••••••••</div>
            </div>
            <button onClick={() => setEditing(true)} className="btn-primary self-start">
              Edit Profile
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="label">Full Name</label>
              <input type="text" name="name" value={form.name} onChange={handleChange} className="input-field" placeholder="Your name" />
            </div>
            <div>
              <label className="label">Email Address</label>
              <input type="email" name="email" value={form.email} onChange={handleChange} className="input-field" placeholder="your@email.com" />
            </div>

            <div className="border-t border-white/[0.06] pt-5">
              <p className="text-white/40 text-xs mb-4">Leave password fields empty to keep your current password</p>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="label">New Password</label>
                  <div className="relative">
                    <input
                      type={showPass ? 'text' : 'password'}
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      className="input-field pr-12"
                      placeholder="New password (optional)"
                    />
                    <button type="button" onClick={() => setShowPass(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 text-sm">
                      {showPass ? '🙈' : '👁'}
                    </button>
                  </div>
                </div>
                {form.password && (
                  <div>
                    <label className="label">Confirm New Password</label>
                    <input
                      type={showPass ? 'text' : 'password'}
                      name="confirm"
                      value={form.confirm}
                      onChange={handleChange}
                      className={`input-field ${form.confirm && form.confirm !== form.password ? 'border-red-500/50' : ''}`}
                      placeholder="Confirm new password"
                    />
                  </div>
                )}
              </div>
            </div>

            {error && (
              <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm animate-fade-in">
                {error}
              </div>
            )}

            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2">
                {loading ? <><div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />Saving...</> : 'Save Changes'}
              </button>
              <button type="button" onClick={handleCancel} className="btn-secondary">Cancel</button>
            </div>
          </form>
        )}
      </div>

      {/* Account info */}
      <div className="card p-5 mt-4">
        <h3 className="text-sm font-semibold text-white/50 uppercase tracking-wider mb-3">Account Details</h3>
        <div className="flex flex-col gap-2 text-sm">
          <div className="flex justify-between">
            <span className="text-white/30">Account ID</span>
            <span className="text-white/60 font-mono text-xs">{user?.id}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/30">Auth method</span>
            <span className="text-white/60">Email & Password</span>
          </div>
        </div>
      </div>
    </div>
  )
}
