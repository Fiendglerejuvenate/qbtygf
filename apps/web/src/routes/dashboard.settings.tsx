// free signals: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from '@tanstack/react-router'
import { SettingsPage } from '../features/workspace/SettingsPage'
export const Route = createFileRoute('/dashboard/settings')({
  head: () => ({ meta: [{ title: 'Cài đặt · VietLens' }] }),
  component: SettingsPage,
})
