'use client'

import { signIn, getProviders } from 'next-auth/react'
import { useEffect, useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Image from 'next/image'
import { Github } from 'lucide-react'
import type { ClientSafeProvider } from 'next-auth/react'

function SignInContent() {
  const [providers, setProviders] = useState<Record<string, ClientSafeProvider> | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const searchParams = useSearchParams()
  const callbackUrl = searchParams.get('callbackUrl') || '/'

  useEffect(() => {
    const setAuthProviders = async () => {
      const res = await getProviders()
      setProviders(res)
    }
    setAuthProviders()
  }, [])

  const handleSignIn = async (providerId: string) => {
    setIsLoading(true)
    await signIn(providerId, { callbackUrl })
  }

  if (!providers) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-text-secondary">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      {/* Background gradient */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        {/* Card */}
        <div className="bg-surface/80 backdrop-blur-lg rounded-2xl border border-border shadow-xl p-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <Image
              src="/images/connexus-icon-color.svg"
              alt="ConNexus"
              width={64}
              height={64}
              priority
            />
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-text-heading mb-2">
              Welcome to ConNexus
            </h1>
            <p className="text-text-secondary">
              Sign in to discover and register for amazing tech conferences
            </p>
          </div>

          {/* Sign-in buttons */}
          <div className="space-y-4">
            {Object.values(providers).map((provider) => (
              <button
                key={provider.name}
                onClick={() => handleSignIn(provider.id)}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 px-6 py-3 bg-gradient-to-r from-primary to-accent text-white font-medium rounded-lg hover:opacity-90 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {provider.name.toLowerCase() === 'github' && (
                  <Github className="w-5 h-5" />
                )}
                {isLoading ? (
                  'Signing in...'
                ) : (
                  `Sign in with ${provider.name}`
                )}
              </button>
            ))}
          </div>

          {/* Footer text */}
          <p className="mt-8 text-center text-sm text-text-secondary">
            By signing in, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>

        {/* Additional info */}
        <p className="mt-6 text-center text-sm text-text-secondary">
          New to ConNexus?{' '}
          <span className="text-primary font-medium">
            Sign in to get started
          </span>
        </p>
      </div>
    </div>
  )
}

export default function SignIn() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-pulse text-text-secondary">Loading...</div>
      </div>
    }>
      <SignInContent />
    </Suspense>
  )
}
