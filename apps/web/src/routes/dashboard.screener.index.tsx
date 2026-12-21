// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute, redirect } from '@tanstack/react-router'
export const Route = createFileRoute('/dashboard/screener/')({
  beforeLoad: () => {
    throw redirect({ to: '/dashboard/screener/performance' })
  },
})
