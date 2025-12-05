import { RegisterForm } from '@/components/auth/RegisterForm'
import { GoogleButton } from '@/components/auth/GoogleButton'
import Link from 'next/link'
import { Separator } from '@/components/ui/separator'

export const metadata = {
  title: 'Register - LandCheck',
  description:
    'Create a new account on LandCheck to verify land ownership and check for disputes.'
}

export default function RegisterPage () {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-linear-to-br from-blue-900 via-purple-900 to-indigo-900">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -top-4 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Glassmorphism Card */}
      <div className="relative z-10 w-full max-w-md">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 shadow-2xl">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Create Account</h1>
            <p className="text-white/70">Join LandCheck to verify land ownership and check for disputes</p>
          </div>

          {/* Google Sign Up */}
          <GoogleButton />

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 h-px bg-white/20"></div>
            <span className="px-4 text-white/60 text-sm font-medium">OR Continue with</span>
            <div className="flex-1 h-px bg-white/20"></div>
          </div>

          {/* Registration Form */}
          <RegisterForm />

          {/* Footer */}
          <div className="mt-8 pt-6 border-t border-white/20 text-center">
            <p className="text-xs text-white/60">
              By creating an account, you agree to our{' '}
              <Link
                href="/terms"
                className="text-blue-300 hover:text-blue-200 font-medium transition-colors"
              >
                Terms of Service
              </Link>{' '}
              and{' '}
              <Link
                href="/privacy"
                className="text-blue-300 hover:text-blue-200 font-medium transition-colors"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-white/70">
              Already have an account?{' '}
              <Link
                href="/login"
                className="font-semibold text-blue-300 hover:text-blue-200 transition-colors"
              >
                Login here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
