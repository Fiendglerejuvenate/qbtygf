// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from '@tanstack/react-router'
import { AuthPage } from '../features/auth/AuthPage'
import { getAuthOptions } from '../lib/auth-options'
export const Route = createFileRoute('/sign-up')({
  validateSearch: (s: Record<string, unknown>): { error?: string } =>
    typeof s.error === 'string' ? { error: s.error } : {},
  loader: () => getAuthOptions(),
  component: function Register() {
    const { google } = Route.useLoaderData()
    const { error } = Route.useSearch()
    return <AuthPage register={true} google={google} failed={Boolean(error)} />
  },
})
