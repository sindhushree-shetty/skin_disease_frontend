
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Signup() {
  const [message, setMessage] = useState('')

  function handleSignup(event) {
    event.preventDefault()
    setMessage('Account creation will be enabled after backend integration.')
  }

  return (
    <div className="min-h-screen bg-[#f5faf8] px-4 py-6 md:px-10">
      <header className="mx-auto flex max-w-7xl items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-700 text-2xl text-white">
            ✳
          </div>
          <div>
            <p className="text-lg font-bold text-slate-800">
              Derma<span className="text-teal-700">Vision</span>
            </p>
            <p className="text-xs text-slate-500">AI Skin Health Assistant</p>
          </div>
        </Link>

        <p className="text-sm text-slate-600">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-teal-700 hover:underline">
            Login
          </Link>
        </p>
      </header>

      <main className="mx-auto mt-10 grid max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-teal-900/5 md:min-h-[650px] md:grid-cols-2">
        <section className="flex items-center justify-center p-6 md:p-12">
          <div className="w-full max-w-md">
            <p className="text-sm font-bold uppercase tracking-widest text-teal-700">
              Join DermaVision
            </p>

            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-800 md:text-4xl">
              Create your account
            </h1>

            <p className="mt-3 leading-7 text-slate-500">
              Start your skin health journey with AI-assisted skin image analysis.
            </p>

            <form onSubmit={handleSignup} className="mt-8 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Full name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email address
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-50"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  placeholder="Create a password"
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-teal-600 focus:ring-4 focus:ring-teal-50"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-teal-700 py-4 font-bold text-white transition hover:bg-teal-800"
              >
                Create Account →
              </button>

              {message && (
                <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
                  {message}
                </p>
              )}
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              By continuing, you agree to use DermaVision for educational purposes.
            </p>
          </div>
        </section>

        <section className="relative flex flex-col justify-between overflow-hidden bg-gradient-to-br from-teal-800 via-teal-700 to-emerald-900 p-8 text-white md:p-12">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-emerald-300/10 blur-2xl" />

          <div className="relative">
            <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm">
              ✦ AI-assisted skin insights
            </span>

            <h2 className="mt-10 text-3xl font-bold leading-tight md:text-4xl">
              Understand your skin.
              <span className="mt-2 block text-teal-200">
                Take care with confidence.
              </span>
            </h2>

            <p className="mt-5 max-w-md leading-7 text-teal-50/80">
              Explore skin image analysis and educational information designed
              to support your skin health journey.
            </p>
          </div>

          <div className="relative mt-10 flex min-h-64 items-center justify-center">
            <div className="absolute h-56 w-56 rounded-full border border-white/20" />
            <div className="absolute h-44 w-44 rounded-full border border-white/20" />
            <div className="flex h-36 w-36 items-center justify-center rounded-full bg-white/10 text-7xl shadow-2xl backdrop-blur">
              ♡
            </div>
          </div>

          <p className="relative text-xs leading-5 text-teal-100/70">
            AI-generated observations are not a medical diagnosis. Consult a
            qualified dermatologist for medical advice.
          </p>
        </section>
      </main>
    </div>
  )
}
