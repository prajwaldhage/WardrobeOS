'use client'

import { useState } from 'react'
import {
  ArrowUpRight,
  CheckCircle2,
  Mail,
  User,
  Loader2,
  AlertTriangle,
  LogIn
} from 'lucide-react'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      // In a real implementation, this would call Supabase auth.resetPasswordForEmail
      // For now, we'll simulate the API call
      await new Promise(resolve => setTimeout(resolve, 1500))

      // Simulate success
      setSuccess(true)
      setEmail('')
    } catch (err) {
      setError('Failed to send reset email. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center py-12">
          <h2 className="font-serif text-2xl tracking-tight mb-4">
            Reset Email Sent
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            If an account exists with that email, you'll receive a password reset link shortly.
          </p>
          <div className="flex items-center justify-center">
            <CheckCircle2 className="h-10 w-10 text-success mr-3" />
            <div>
              <p className="text-sm font-medium">Check your inbox</p>
              <p className="text-xs text-muted-foreground">
                For password reset instructions
              </p>
            </div>
          </div>
          <button
            onClick={() => window.location.href = '/login'}
            className="mt-6 flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-border border-border text-muted-foreground hover:bg-muted"
          >
            <ArrowUpRight size={20} />
            Back to login
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h1 className="font-serif text-3xl tracking-tight">Forgot Password</h1>
          <p className="text-sm text-muted-foreground">
            Enter your email address to receive a password reset link
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <label className="block text-sm font-medium mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full px-4 py-3 text-sm rounded-border border-border focus:outline-none focus:ring-2 focus:ring-ring"
              required
              autoFocus
            />
            {error && (
              <p className="text-xs text-destructive mt-1">
                <AlertTriangle size={14} className="mr-2" />
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center px-4 py-3 text-sm font-medium rounded-border bg-primary text-primary-foreground hover:bg-primary/80"
          >
            {loading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4" />
                Sending...
              </>
            ) : (
              <>
                <Mail className="mr-2" />
                Send Reset Link
              </>
            )}
          </button>
        </form>

        <div className="text-center text-xs text-muted-foreground">
          <p>
            Remember your password?{' '}
            <a href="/login" className="font-medium hover:text-primary">
              Sign in
            </a>
          </p>
          <p>
            Don't have an account?{' '}
            <a href="/signup" className="font-medium hover:text-primary">
              Create account
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}